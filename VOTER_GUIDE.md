# Step-by-Step Guide: How to Vote on the Electronic Voting Machine (EVM)

Welcome! This guide will walk you through the complete voting process from start to finish.

---

## Phase 1: Getting Started

### Step 1: Open the Website
1. Open your web browser
2. Go to: `http://localhost:3000`
3. You'll see the **EVM Home Page** with three options:
   - 👨‍💼 Admin Portal
   - 👮 Officer Portal  
   - 🗳️ Voter Portal

### Step 2: Go to Voter Portal
Click on the **Voter Portal** card (the purple one with 🗳️ icon)

You'll see two options:
- **Login** - If you already have an account
- **Register** - If you're a new voter

---

## Phase 2: Registration (First Time Only)

If you're voting for the **first time**, follow this:

### Step 3: Click "Register"
You'll be taken to the Voter Registration form at `/voter/register`

### Step 4: Fill in Your Information

**Personal Details:**
- **Full Name**: Enter your complete name
- **Father's Name**: Enter your father's name
- **Date of Birth**: Select your birth date
- **Gender**: Choose Male, Female, or Other

**Identification:**
- **Aadhaar Number**: Enter your 12-digit Aadhaar number
- **Voter ID**: Enter your voter ID (or election officer will provide it)
- **Phone Number**: Enter 10-digit phone number
- **Email**: Enter your email address

**Address:**
- **Address**: Enter your full residential address

**Security:**
- **Password**: Create a strong password (minimum 6 characters)
- **Confirm Password**: Re-enter the password to confirm

### Step 5: Submit Registration
Click the **"Register"** button

**What happens next:**
- Your registration is submitted
- You'll see a success message
- Your account is now pending approval
- An election officer will verify your documents
- You'll receive a notification when approved

### ⏳ Waiting for Approval
- Registration can take 1-2 days
- Officer verifies your identity and documents
- You cannot vote until status is "Approved"
- Check back later or wait for notification

---

## Phase 3: Login to Vote

Once your registration is **Approved**, you can login to vote.

### Step 6: Click "Voter Login"
Go back to home page → Click **Voter Portal** → Select **Login**

### Step 7: Enter Your Credentials

**On the Voter Login page:**
- **Voter ID**: Enter the voter ID you registered with (or email)
  - Example: `voter@example.com`
- **Password**: Enter the password you created during registration

### Step 8: Click "Login"
The form will show "Logging in..." while processing.

**Success!** You'll be redirected to your Voter Dashboard.

---

## Phase 4: Choose an Election

### Step 9: View Available Elections
On your dashboard, you'll see:
- **Active Elections** - Elections you can vote in now
- **Past Elections** - Elections that have ended
- **Upcoming Elections** - Elections starting soon

### Step 10: Select an Election to Vote
Find the election you want to participate in and click **"Vote Now"** button.

Example elections might be:
- 🏛️ General Elections 2024
- 🏢 State Assembly Elections
- 🏘️ Local Government Elections

---

## Phase 5: The EVM Machine Interface

You're now in the **Electronic Voting Machine (EVM)** booth!

### What You'll See

The voting machine has several parts:

#### 1. Status Indicator Lights (Top)
Four colored circular lights that show the voting status:

- 🟡 **Yellow Light** - WAITING
  - Means: Machine is initializing
  - What to do: Wait for the officer's approval

- 🟢 **Green Light** - READY
  - Means: Officer approved you, ready to vote
  - What to do: Select a candidate

- 🔵 **Blue Light** - VOTING
  - Means: Your vote is being recorded
  - What to do: Wait, do not click anything

- 🔴 **Red Light** - VOTED
  - Means: Vote successfully recorded
  - What to do: Take your receipt

#### 2. Candidate Selection Panel
The main voting area showing all candidates organized in a grid.

**For each candidate, you'll see:**
- 🎯 **Party Logo** (symbol or image)
- **Candidate Name** (the person running)
- **Party Name** (the political party)
- **Additional Info** (age, experience, etc.)

#### 3. Control Buttons
- **Vote** Button - Click to confirm your choice
- **Cancel** Button - Go back without voting
- **Reset** Button - Deselect and choose again

---

## Phase 6: Casting Your Vote

### Step 11: Wait for Green Light
When you enter the booth:
1. Yellow light appears (waiting for permission)
2. Officer verifies your identity
3. Officer approves you in the system
4. Green light turns on (you're ready!)

### Step 12: Select Your Candidate
When the **green light is on**:

1. **Look at all candidates** displayed as cards/buttons
2. **Read the information**:
   - Candidate's name
   - Party symbol/logo
   - Party name
   - Background details

3. **Click on the candidate** you want to vote for
   - The selected candidate will be highlighted
   - A checkmark (✓) shows your choice

### Step 13: Review Your Selection
Before voting:
1. Make sure your chosen candidate is clearly highlighted
2. Double-check the name and party
3. Confirm this is who you want to vote for

### Step 14: Confirm Your Vote
Click the **"Confirm Vote"** button.

**Important:** This action CANNOT be undone!

### Step 15: Watch the Blue Light
After confirmation:
1. Blue light turns on (vote is recording)
2. You'll see "Recording vote..." message
3. The machine processes your vote
4. This takes 2-3 seconds

### Step 16: Receive Red Light & Receipt
When voting is complete:
1. **Red light turns on** (vote recorded successfully)
2. A **receipt is displayed** showing:
   - "VOTE RECORDED" message
   - **Receipt ID** (unique number for your vote)
   - Verification checkmarks
   - Your voter ID

---

## Phase 7: Important - Save Your Receipt

### Step 17: Note Your Receipt ID
**The Receipt ID is very important!**

Example format: `REC-2024-ABC123XYZ`

**What to do:**
1. **Write it down** on paper
2. **Screenshot it** on your phone
3. **Remember the number** in case you need to verify later

**Why it matters:**
- You can use it to verify your vote was counted
- It proves you voted
- It's unique to your vote
- It keeps your voting anonymous but traceable

### Step 18: Print Receipt (Optional)
Click **"Print Receipt"** if you want a physical copy for your records.

### Step 19: Return to Dashboard
Click **"Return to Dashboard"** to go back.

---

## Phase 8: After Voting

### What Happens Now?

1. **Your vote is recorded** anonymously in the system
2. **No one can see** who you voted for
3. **Your identity remains private** (vote anonymity maintained)
4. **Receipt ID is proof** of your participation
5. **Election results** updated in real-time

### Step 20: View Election Results (Optional)
After voting, you can:
1. Go to home page
2. Look for "View Results" link
3. See live vote counts for the election
4. See which candidate is leading

---

## Quick Reference: Machine Lights

| Light | Color | Meaning | What To Do |
|-------|-------|---------|-----------|
| Ready | 🟢 Green | You can vote | Select candidate |
| Waiting | 🟡 Yellow | Waiting for approval | Wait for officer |
| Voting | 🔵 Blue | Recording your vote | Don't click anything |
| Voted | 🔴 Red | Vote recorded | Take receipt |

---

## Troubleshooting

### Problem: I'm stuck on the Yellow Light
**Solution:** Wait for the election officer to approve you in the admin system.

### Problem: I accidentally selected the wrong candidate
**Solution:** Click the candidate button again to deselect, then click the correct one.

### Problem: I need to change my vote after voting
**Solution:** Unfortunately, once the red light appears, your vote is locked and cannot be changed. Voting is final.

### Problem: I lost my receipt ID
**Solution:** You can still log back in to your dashboard to view the receipt. Go to Voter Dashboard → View Receipt.

### Problem: I forgot my password
**Solution:** Contact the election officer or administrator to reset your password.

---

## Important Rules

✓ **Do:** Take your time selecting a candidate
✓ **Do:** Remember your receipt ID
✓ **Do:** Keep your receipt safe
✓ **Do:** Tell others your experience voting

✗ **Don't:** Share your password with anyone
✗ **Don't:** Take photos inside voting booth
✗ **Don't:** Discuss your vote outside the booth
✗ **Don't:** Let someone else use your account

---

## Security & Privacy

Your vote is completely **ANONYMOUS**:
- Your name is NOT stored with your vote
- Your receipt ID is separate from your identity
- No one can see who you voted for
- Vote is encrypted and secure

---

## Summary: 5 Simple Steps

1. **Register** - Fill your information (once only)
2. **Wait** - Get approved by officer
3. **Login** - Enter your credentials
4. **Select** - Choose your candidate
5. **Confirm** - Click vote and get receipt

---

## Need Help?

If you have questions:
1. Ask the election officer at the voting booth
2. Check this guide again
3. Contact the election helpline

**Remember:** Your vote is YOUR power. Vote wisely!

---

**Happy Voting! 🗳️**
