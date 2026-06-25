# EVM Machine Design & Status Lights Implementation

## Overview
The voting system has been redesigned to look like a real Electronic Voting Machine (EVM) with physical machine appearance, indicator lights, and party logos.

## Status Indicator Lights

### Machine States and Light Indicators

1. **WAITING STATE** 🟡 Yellow Light
   - Initial state when machine boots up
   - No candidates can be selected
   - Machine displays: "Waiting for permission..."
   - Scenario: Officer has not yet authorized the voter

2. **READY STATE** 🟢 Green Light
   - Machine loaded candidates successfully
   - Voter can select and vote
   - Machine displays: "Ready to vote"
   - Scenario: Officer granted permission, voter ready to vote

3. **VOTING STATE** 🔵 Blue Light
   - Vote is being processed and sent to server
   - Selection temporarily disabled
   - Machine displays: "Voting in progress..."
   - Scenario: Vote being recorded, please wait

4. **VOTED STATE** 🔴 Red Light
   - Vote has been successfully recorded
   - Receipt ID displayed
   - No further selections possible
   - Machine displays: "Vote recorded"
   - Scenario: Voting complete, return to dashboard

## Component Structure

### EVMMachine Component (`components/voting/EVMMachine.tsx`)

**Props:**
```typescript
interface EVMMachineProps {
  candidates: Candidate[];           // List of candidates to vote for
  parties: Party[];                  // List of parties with logos
  selectedCandidate: string | null;   // Currently selected candidate ID
  onSelectCandidate: (id: string) => void;  // Callback for candidate selection
  machineStatus: 'waiting' | 'ready' | 'voting' | 'voted';
  onVote: () => void;                // Vote confirmation callback
  isLoading: boolean;                // Loading/voting state
}
```

**Features:**
- Realistic EVM machine interface with metallic gray/black exterior
- Four colored LED lights (Yellow, Green, Blue, Red) with glow effects
- Status display panel
- Candidate selection buttons with party logos
- Sequential button numbering
- Control buttons (Clear, Confirm Vote, Help)

## Party Logo Integration

Parties now support logo images:

### Party Model
```typescript
interface IParty {
  name: string;
  symbol: string;
  symbolImage?: string;  // Optional image URL
  color: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Displaying Logos
- If `symbolImage` exists, displays the party logo
- Falls back to text symbol if no image
- Logo displayed in a bordered box on each candidate button

## Voting Flow

### Step 1: Machine Startup (WAITING → READY)
```
1. Voter enters voting booth
2. Machine displays "Waiting for permission"
3. Yellow light is active
4. Officer approves voter (backend check)
5. Candidates load automatically
6. Machine transitions to READY state (Green light)
```

### Step 2: Candidate Selection (READY)
```
1. Green light active
2. Voter can click any candidate button
3. Selected candidate highlighted with yellow ring
4. Button shows check mark animation
5. Selected party logo and name highlighted
```

### Step 3: Vote Confirmation (READY → VOTING)
```
1. Voter clicks "CONFIRM VOTE" button
2. Machine transitions to VOTING state (Blue light)
3. Vote data sent to server
4. Machine displays "Voting in progress..."
5. UI temporarily disabled
```

### Step 4: Vote Recorded (VOTING → VOTED)
```
1. Server confirms vote recorded
2. Machine transitions to VOTED state (Red light activates)
3. Receipt ID displayed
4. Machine displays "Vote recorded"
5. Voter can print receipt or return to dashboard
```

### Step 5: Reset (After Review)
```
1. Voter clicks "Return to Dashboard"
2. Machine resets for next voter
3. Back to WAITING state
```

## Visual Design Elements

### EVM Machine Appearance
- Metallic gray/black exterior
- Yellow border/accent color (authority color)
- Digital display panel
- Rugged, industrial look
- Monospace font (Monaco/Courier) for authentic feel

### Indicator Lights
- 4 circular LED lights (12px size initially, scales to 48px)
- Glow effect when active (CSS box-shadow)
- Pulse animation for active state
- Color-coded for universal understanding
- Labeled below: WAIT, READY, VOTE, VOTED

### Control Buttons
- Similar appearance to physical EVM buttons
- Clear feedback on hover/disabled states
- Green for action buttons, Gray for neutral
- All caps text with uppercase styling
- Bordered style matching machine aesthetic

## CSS Animations

### Active Light Pulse
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
```

### Button Hover Scale
```css
transform: scale(1.05);
transition: all 0.2s ease;
```

## Party Logo Upload

When creating/editing parties:
1. Admin provides party name
2. Admin provides party symbol (text)
3. Admin can optionally upload party logo (image)
4. Logo stored as URL/image path
5. Logo automatically displays on candidate buttons

## Testing the Implementation

### Mock Testing Flow
1. Create election with candidates and parties
2. Access voting booth: `/voter/voting/[electionId]`
3. Observe machine states:
   - Initial: Yellow light (Waiting)
   - After loading: Green light (Ready)
   - During vote: Blue light (Voting)
   - After vote: Red light (Voted)

### Visual Verification
- All 4 lights visible on top panel
- Status text updates correctly
- Selected candidate shows with checkmark
- Party logos display properly
- Receipt formatted with dark theme

## Future Enhancements

1. Biometric voter verification
2. QR code for vote verification
3. Multi-language support
4. Voice guidance option
5. Braille buttons for accessibility
6. Paper trail receipt printer simulation
7. Network status indicator
8. System uptime counter

## Accessibility Features

- High contrast colors
- Large clickable areas
- Clear status indicators
- Labeled buttons
- Keyboard navigation support
- Screen reader friendly text
