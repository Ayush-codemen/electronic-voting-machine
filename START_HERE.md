# START HERE: Your First Vote - Quick Guide

Welcome to the Electronic Voting Machine! This is a quick reference to get you voting in minutes.

---

## The 6 Simple Steps to Vote

### 1. GO TO THE WEBSITE
```
Open: http://localhost:3000
Click: Voter Portal (purple card with 🗳️)
```

### 2. ARE YOU REGISTERING FOR THE FIRST TIME?

**If YES (New Voter):**
```
Click: "Register"
Fill: Your personal information
      - Name, Date of Birth, Address
      - Aadhaar, Voter ID, Phone, Email
      - Create a password
Click: Submit Registration
Wait: 1-2 days for officer approval
```

**If NO (Already Registered):**
```
Click: "Login"
Enter: Your Voter ID / Email
Enter: Your Password
Click: Login
```

### 3. WAIT FOR APPROVAL (NEW VOTERS ONLY)
```
Status: Pending Approval
Who: Election Officer reviews your documents
Time: 1-2 days
Next: Officer approves you (you can't vote until then)
```

### 4. LOGIN TO YOUR ACCOUNT
```
Go to: http://localhost:3000/voter-login
Enter: voter@example.com
Enter: voter123
Click: Login
Result: You'll see your Voter Dashboard
```

### 5. SELECT AN ELECTION TO VOTE
```
On Dashboard: See available elections
Click: "Vote Now" on the election you want
Result: EVM Machine opens
```

### 6. CAST YOUR VOTE IN THE EVM MACHINE

**Watch the Status Lights:**

```
🟡 YELLOW (Waiting) 
   → Officer verifies you

🟢 GREEN (Ready)
   → SELECT A CANDIDATE
   → Click the candidate card
   → Verify your choice
   → Click "Confirm Vote"

🔵 BLUE (Voting)
   → Vote is recording
   → Wait 2-3 seconds
   → Don't click anything

🔴 RED (Voted)
   → VOTE RECORDED SUCCESSFULLY
   → Get your Receipt ID
```

---

## Your Receipt ID - SAVE IT!

After voting, you get a unique Receipt ID:

```
Example: REC-2024-ABC123XYZ789
```

**What to do:**
- Write it on paper
- Screenshot it on your phone
- Use it to verify your vote later

**Why:**
- Proves you voted
- Keeps vote anonymous
- Verifiable and secure

---

## Test Credentials (For Practice)

Use these to test the system:

```
VOTER LOGIN:
┌─────────────────────────┐
│ Voter ID: voter@example.com
│ Password: voter123
└─────────────────────────┘

ADMIN LOGIN (to set up elections):
┌─────────────────────────┐
│ Email: admin@example.com
│ Password: admin123
└─────────────────────────┘

OFFICER LOGIN (to approve voters):
┌─────────────────────────┐
│ Email: officer@example.com
│ Password: officer123
└─────────────────────────┘
```

---

## Common Questions

### Q: Can I change my vote after voting?
A: No. Once the red light appears, your vote is FINAL and cannot be changed.

### Q: Is my vote secret?
A: Yes! Your vote is completely anonymous. Only your Receipt ID connects to your vote, and no one can see who you voted for.

### Q: What if I make a mistake?
A: Before confirming, you can click the candidate again to deselect and choose someone else.

### Q: How long does voting take?
A: About 5 minutes total, including selection and confirmation.

### Q: What if I lose my Receipt ID?
A: You can log back into your account to view it anytime.

---

## Important Safety Rules

✓ Keep your password SECRET
✓ Save your Receipt ID
✓ Take your time selecting
✓ Verify before confirming
✓ Remember: Your vote is FINAL

✗ Don't share your password
✗ Don't vote twice (system prevents this)
✗ Don't rush your selection
✗ Don't take photos in voting booth
✗ Don't vote for someone by mistake

---

## The EVM Machine (Visual Guide)

```
┌─────────────────────────────────────────┐
│  STATUS LIGHTS (Top)                    │
│  🟡 🟢 🔵 🔴                            │
├─────────────────────────────────────────┤
│  CANDIDATE SELECTION (Center)           │
│  ┌──────────────────────────────────┐   │
│  │ [Candidate 1] [Candidate 2]      │   │
│  │ [Party Logo] [Party Logo]        │   │
│  │                                  │   │
│  │ [Candidate 3] [Candidate 4]      │   │
│  │ [Party Logo] [Party Logo]        │   │
│  └──────────────────────────────────┘   │
├─────────────────────────────────────────┤
│  BUTTONS (Bottom)                       │
│  [Cancel] [Reset] [Confirm Vote]        │
└─────────────────────────────────────────┘
```

---

## Step-by-Step With Candidate Selection

### When GREEN LIGHT appears:

1. **Read all candidates**
   - See candidate name
   - See party name and logo
   - See candidate details

2. **Choose your candidate**
   - Click the candidate card you prefer
   - It will be HIGHLIGHTED

3. **Verify your choice**
   - Make sure correct candidate is highlighted
   - Double-check the name and party

4. **Confirm your vote**
   - Click: "Confirm Vote" button
   - ⚠️ This CANNOT be undone!

5. **Watch the lights change**
   - Blue light appears (voting)
   - Red light appears (voted)

6. **Save your receipt**
   - Screenshot the Receipt ID
   - Write it down
   - Keep it safe

---

## Real Example: Your First Vote

```
TIME: 10:00 AM
LOCATION: Voting Booth 1
ELECTION: General Elections 2024

ACTION 1: Open website
          http://localhost:3000

ACTION 2: Click Voter Portal

ACTION 3: Click "Login"

ACTION 4: Enter credentials
          Email: voter@example.com
          Password: voter123

ACTION 5: Click "Vote Now" for General Elections

ACTION 6: Wait for GREEN LIGHT

ACTION 7: See 4 candidates displayed
          - Candidate A (Party X)
          - Candidate B (Party Y)
          - Candidate C (Party Z)
          - Candidate D (Independent)

ACTION 8: Click on Candidate A

ACTION 9: Card highlights in blue

ACTION 10: Click "Confirm Vote"

ACTION 11: Blue light appears (recording)

ACTION 12: Red light appears (success!)

ACTION 13: Receipt ID shown: REC-2024-ABC123

ACTION 14: Screenshot and save Receipt ID

ACTION 15: Click "Return to Dashboard"

RESULT: Vote successfully cast! ✓
```

---

## Need More Information?

- **Full Guide**: Read `VOTER_GUIDE.md` (detailed 327-line guide)
- **Flowchart**: Read `VOTING_FLOWCHART.txt` (visual process)
- **Admin Help**: Ask an election officer at the booth
- **Technical Issues**: Contact the election helpline

---

## Summary: What You Need to Know

| What | How |
|------|-----|
| Access | http://localhost:3000 |
| First Time | Register → Wait for approval → Login |
| Already Registered | Login with credentials |
| Voting | Select candidate → Confirm → Done |
| Status | Green = Ready, Red = Done |
| Receipt | Save your Receipt ID |
| After Voting | Vote is final and anonymous |

---

## You're Ready to Vote! 🗳️

Follow these 6 steps and you'll successfully cast your vote:
1. Go to website
2. Login (or register if first time)
3. Select election
4. Enter EVM booth
5. Choose candidate when green light appears
6. Save receipt and you're done!

**Your vote matters. Vote wisely!**

For questions, refer to VOTER_GUIDE.md or ask the election officer.
