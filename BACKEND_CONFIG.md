# Backend Configuration

This application is configured to use your deployed backend at `https://novenutility-backend.onrender.com`.

## Current Configuration

- **Production Backend**: `https://novenutility-backend.onrender.com/api`
- **Local Backend**: `http://localhost:3001/api` (for development)

## How to Change Backend URL

### Option 1: Modify the config file (Recommended)

Edit `lib/config.js` and change the `CURRENT` value:

```javascript
// For production
CURRENT: "https://novenutility-backend.onrender.com/api"

// For local development
CURRENT: "http://localhost:3001/api"
```

### Option 2: Use Environment Variables

Create a `.env.local` file in your project root:

```bash
# For production
NEXT_PUBLIC_API_URL=https://novenutility-backend.onrender.com/api
NEXT_PUBLIC_BASE_URL=https://novenutility-backend.onrender.com

# For local development
# NEXT_PUBLIC_API_URL=http://localhost:3001/api
# NEXT_PUBLIC_BASE_URL=http://localhost:3001
```

### Option 3: Quick Switch Functions

You can also use the helper functions in your code:

```javascript
import { switchToLocal, switchToProduction } from "@/lib/config"

// Switch to local backend
const localUrl = switchToLocal()

// Switch to production backend
const productionUrl = switchToProduction()
```

## Tools Already Configured

The following tools are already configured to use the backend:

- ✅ PDF to Word converter
- ✅ Template Editor

## Tools Ready for Backend Integration

The following tools have UI ready but need backend endpoints:

- ⏳ Merge PDF
- ⏳ Split PDF
- ⏳ Compress PDF
- ⏳ Rotate PDF
- ⏳ Add Watermark
- ⏳ Add Page Numbers
- ⏳ Protect PDF
- ⏳ Unlock PDF
- ⏳ Repair PDF
- ⏳ Word to PDF
- ⏳ Excel to PDF
- ⏳ PowerPoint to PDF
- ⏳ HTML to PDF
- ⏳ JPG to PDF
- ⏳ PDF to Excel
- ⏳ PDF to PowerPoint
- ⏳ PDF to JPG
- ⏳ Sign PDF
- ⏳ Organize PDF
- ⏳ Edit PDF
- ⏳ AI Compare Documents

## Testing the Connection

You can test if your backend is accessible by visiting:
`https://novenutility-backend.onrender.com/api/health`

## Notes

- The configuration is centralized in `lib/config.js`
- All API calls use the `getApiBaseUrl()` function
- Download URLs use the `getBaseUrl()` function
- Changes to the config file require restarting the development server
