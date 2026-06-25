# Party Logo Setup Guide

## Adding Party Logos to Your EVM System

### Method 1: Using Admin Panel (Recommended)

1. **Login to Admin Portal**
   - Navigate to: `http://localhost:3000/admin-login`
   - Enter admin credentials

2. **Create/Edit Party**
   - Go to: Admin Dashboard → Manage Parties
   - Fill in party details:
     - **Name**: Party's official name (e.g., "Democratic Party")
     - **Symbol**: Text symbol (e.g., "DP" or emoji like "🦁")
     - **Color**: Party color in hex (e.g., "#3B82F6" for blue)
     - **Logo Image**: Upload party logo image

3. **Logo Image Requirements**
   - Format: PNG, JPG, GIF, WebP
   - Size: 200x200px recommended (will be scaled to fit)
   - Max file size: 5MB
   - Should be square for best appearance

### Method 2: Direct API Call

```bash
# Upload party with logo
curl -X POST http://localhost:3000/api/parties/create \
  -H "Authorization: Bearer <TOKEN>" \
  -F "name=Democratic Party" \
  -F "symbol=DP" \
  -F "color=#3B82F6" \
  -F "logo=@path/to/logo.png"
```

### Method 3: Manual Database Entry

If using MongoDB directly:

```javascript
db.parties.insertOne({
  name: "Democratic Party",
  symbol: "DP",
  color: "#3B82F6",
  symbolImage: "https://your-cdn.com/parties/dp-logo.png",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

## Sample Party Data

### Example Parties for Testing

```javascript
const sampleParties = [
  {
    name: "National Democratic Alliance",
    symbol: "NDA",
    color: "#FF9933",
    symbolImage: "path-to-orange-logo.png"
  },
  {
    name: "Indian National Congress",
    symbol: "INC",
    color: "#19AAED",
    symbolImage: "path-to-blue-logo.png"
  },
  {
    name: "Left Front",
    symbol: "LF",
    color: "#FF0000",
    symbolImage: "path-to-red-logo.png"
  },
  {
    name: "Independent",
    symbol: "IND",
    color: "#808080",
    symbolImage: null // Falls back to text symbol
  }
]
```

## Displaying Logos in Voting Booth

### How It Works

When a voter selects a candidate, the EVM machine displays:

1. **Party Logo** - In a bordered box, shows the party's symbolImage
2. **Party Name** - Text label below the logo
3. **Candidate Name** - Name of the selected candidate
4. **Button Number** - Sequential number for the button

### Example HTML Output

```html
<button>
  <!-- Logo Box -->
  <div class="w-16 h-16 bg-gray-900 rounded border-2 border-gray-500">
    <img src="path-to-logo.png" alt="Party Logo" />
  </div>
  
  <!-- Party Name -->
  <p>Democratic Party</p>
  
  <!-- Candidate Name -->
  <p>John Smith</p>
  
  <!-- Button Number -->
  <span>1</span>
</button>
```

## Logo Upload Configuration

### Storage Options

1. **Vercel Blob** (Built-in)
   - Recommended for production
   - Simple API integration
   - Automatic CDN delivery

2. **Local File System**
   - For development/testing
   - Stored in `/public/parties/`
   - Access via `/parties/logo-name.png`

3. **External CDN**
   - CloudFlare, Cloudinary, AWS S3
   - Configure in environment variables

### Environment Variables

```env
# For external storage
PARTY_LOGO_CDN_URL=https://cdn.example.com
NEXT_PUBLIC_LOGO_PATH=/parties/logos/

# For Vercel Blob
BLOB_READ_WRITE_TOKEN=your_token_here
```

## Creating Candidate with Party

When adding a candidate to an election:

```javascript
const candidate = {
  name: "John Smith",
  partyId: "party_id_from_step_above", // Reference the party
  electionId: "election_id",
  symbol: "JDS", // Individual symbol for candidate button
  manifesto: "Campaign promises...",
  education: "B.Tech, MBA",
  criminalCases: 0,
  assets: 50000000,
  age: 42,
  experience: 15,
  image: "optional-candidate-photo.jpg"
}
```

## Troubleshooting

### Logo Not Displaying

1. **Check the URL**
   - Verify `symbolImage` path is correct
   - Test URL in browser directly

2. **Check Image Permissions**
   - Ensure image is publicly accessible
   - Check CORS headers if using external CDN

3. **Check File Size**
   - Some images may be too large
   - Optimize with tools like TinyPNG

### Logo Appears Stretched

1. **Check Image Dimensions**
   - Use square images (200x200px)
   - Aspect ratio should be 1:1

2. **CSS Fix**
   - Current CSS uses `object-contain`
   - This maintains aspect ratio

### Logo Not Updating

1. **Clear Cache**
   - Browser cache may show old version
   - Use Ctrl+Shift+Delete to clear

2. **Hard Refresh**
   - Ctrl+F5 or Cmd+Shift+R

3. **Check Database**
   - Verify logo URL updated in MongoDB

## API Response Example

```json
{
  "success": true,
  "data": {
    "party": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Democratic Party",
      "symbol": "DP",
      "color": "#3B82F6",
      "symbolImage": "https://cdn.example.com/parties/dp-logo.png",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  }
}
```

## Best Practices

1. **Use Standard Party Symbols**
   - Use official party logos for authenticity
   - Ensure clear visibility at small sizes

2. **Maintain Consistent Sizing**
   - All logos should be similar dimensions
   - 200x200px is ideal

3. **Color Contrast**
   - Ensure logo is visible on gray background
   - Test with different background colors

4. **Accessibility**
   - Include alt text for screen readers
   - Already handled in component

5. **Performance**
   - Compress images before upload
   - Use appropriate formats (PNG for logos with transparency)

## Live Testing

### Test the Full Flow

1. Create 3-4 parties with different logos
2. Create election with these parties
3. Add candidates associated with parties
4. Access voting booth: `/voter/voting/[electionId]`
5. Observe:
   - Logos display on candidate buttons
   - Party name displays correctly
   - Selection highlights properly
   - Receipt shows after voting
