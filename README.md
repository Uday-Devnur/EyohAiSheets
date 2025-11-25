# EyohSheet - Dheyo AI Google Sheets Integration

A Google Apps Script add-on that brings Dheyo AI's powerful image generation capabilities directly into Google Sheets. View your AI-generated images, track generations, and monitor usage—all within your spreadsheet.

## Features

### Custom Functions

- **`=getem()`** - Fetch your recent AI generations (returns URLs)
- **`=GET_USER_USAGE(userId)`** - Check usage metrics for any user

### Menu Actions

- **Show Generations with Images** - Display your generations with images visible directly in cells (recommended)
- **Refresh Data** - Quick refresh of your user profile and authentication status

## Setup

### Prerequisites

- Node.js (v14 or higher)
- npm
- Google Apps Script CLI (clasp)
- A Dheyo AI account and API token

### Installation

1. **Clone or download this repository**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure clasp (Google Apps Script CLI)**
   ```bash
   npx clasp login
   ```

4. **Create or link a Google Apps Script project**
   - For a new project:
     ```bash
     npx clasp create --type sheets --title "Dheyo AI Integration"
     ```
   - For an existing project, update `.clasp.json` with your script ID

5. **Set your API token**
   - Open your Google Sheet
   - Go to Extensions → Apps Script
   - Click Project Settings (gear icon)
   - Scroll to Script Properties
   - Add a property:
     - Property: `API_TOKEN`
     - Value: `your_dheyo_api_token_here`

### Deployment

1. **Build the project**
   ```bash
   npx rollup -c
   ```

2. **Push to Google Apps Script**
   ```bash
   npx clasp push
   ```

3. **Reload your Google Sheet**
   - Close and reopen your spreadsheet
   - You should see a "Dwarpaal" menu appear

## Usage

### Show Generations with Images (Menu Action) - **Recommended**

The best way to view your generations with images is through the menu action.

**Usage:**
1. Click **Dwarpaal** menu → **Show Generations with Images**
2. Confirm the prompt
3. Images will appear directly in your sheet!

**Features:**
- Images displayed using `=IMAGE()` formulas (actually visible!)
- Automatic column sizing and row heights
- Clean formatting with bold headers
- Clears the active sheet and inserts fresh data

**Result:**
Your sheet will show a beautiful table with images directly visible in the Gen URL and Uploads columns.

---

### getem() - Custom Function

Returns generation data as URLs (images are NOT displayed directly due to Google Sheets limitations).

**Usage:**
```
=getem()
```

**Returns:**
| ID | Type | Generation Method | Prompt | Status | Gen URL | Uploads |
|---|---|---|---|---|---|---|
| 69e508a6... | image | text-to-image | A hyperrealistic... | completed | https://... | https://... |

**Note:** Custom functions can only return values (strings, numbers), not executable formulas. To see images, use the menu action above or manually wrap URLs with `=IMAGE(F2)`.

---

### GET_USER_USAGE(userId)

Check usage metrics for a specific user.

**Usage:**
```
=GET_USER_USAGE("user_id_here")
```

**Returns:**
```
Used: 42
```

Shows the number of image generations used by the specified user.

## Project Structure

```
eyohsheet/
├── src/
│   ├── index.ts              # Main custom functions and menu
│   ├── api-client.ts         # Dheyo AI API client
│   ├── gas-client-setup.ts   # Gas client utilities
│   └── SyncPromise.ts        # Synchronous promise utilities
├── dist/
│   ├── index.js              # Compiled output
│   └── appsscript.json       # Apps Script manifest
├── rollup.config.mjs         # Build configuration
├── package.json
└── README.md
```

## API Configuration

The project uses the Dheyo AI API with the following endpoints:

- **Base URL:** `https://api.dheyo.ai`
- **Authentication:** Bearer token (stored in Script Properties)
- **Endpoints used:**
  - `/v1/generations` - List generations
  - `/v1/auth/me` - User profile
  - `/v1/users/{userId}/usage` - User usage metrics

## Development

### Building

Compile TypeScript to Google Apps Script compatible JavaScript:

```bash
npx rollup -c
```

### Testing

After pushing changes:

1. Open your Google Sheet
2. Use the custom functions in cells
3. Check Apps Script logs: Extensions → Apps Script → Executions

### Local Development

The project uses:
- **TypeScript** for type safety
- **Rollup** for bundling
- **Babel** for transpilation
- **Google Apps Script types** for IntelliSense

## Troubleshooting

### "Please provide a user ID" error
Make sure you're passing a valid user ID string to `GET_USER_USAGE()`.

### "Error: API Error 401"
Your API token may be invalid or expired. Update it in Script Properties:
1. Extensions → Apps Script
2. Project Settings → Script Properties
3. Update the `API_TOKEN` value

### Images not displaying
- Ensure the generation URLs are public and accessible
- Check that the `=IMAGE()` formula is being processed (it should show as a clickable formula, not plain text)
- Verify the images exist and haven't expired

### Custom functions not appearing
- Ensure you've run `npx clasp push`
- Close and reopen your Google Sheet
- Wait a few moments for Google Sheets to recognize the new functions

## Contributing

This is a private project for Dheyo AI integration. For issues or feature requests, contact the development team.

## License

ISC

## Author

Udaykumar N

---

**Note:** Keep your API token secure. Never commit it to version control or share it publicly.
