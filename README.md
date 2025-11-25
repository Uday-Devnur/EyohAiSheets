# EyohSheet - Dheyo AI Google Sheets Integration

A Google Apps Script integration that brings the full power of Dheyo AI's API directly into Google Sheets. Create custom functions to fetch generations, check usage, manage models, and more—all within your spreadsheet.

## ✨ Features

### 🔧 Custom Functions
Write your own custom functions using the comprehensive API client:

- **`GET_MY_GENERATIONS()`** - Fetch your recent AI generations
- **`GET_USER_USAGE(userId)`** - Check usage metrics
- Or create any custom function you need using the full API!

### 📋 Menu Actions
- **Refresh Data** - Get your user profile and authentication status

### 🎯 Full API Access
The project includes a complete API client generated from your Swagger spec with 50+ endpoints organized by resource:
- `api.auth.*` - Authentication
- `api.generations.*` - AI generations
- `api.models.*` - Model management
- `api.files.*` - File uploads
- `api.datasets.*` - Dataset management
- `api.sequences.*` - Studio sequences
- `api.playlists.*` - Playlist management
- `api.finetuning.*` - Model finetuning
- `api.loraModels.*` - LoRA models
- `api.billing.*` - Subscriptions & wallets
- `api.admin.*` - Admin endpoints

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm
- A Dheyo AI account and API token

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd eyohsheet
   ```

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
     - Value: `your_dheyo_api_token_here` (JWT token from your login)

### Deployment

**One-step deploy:**
```bash
npm run deploy
```

Or build and push separately:
```bash
npm run build
npm run push
```

**Reload your sheet:**
- Close and reopen your spreadsheet
- You should see a "Dwarpaal" menu appear

## 📖 Usage

### Using Built-in Custom Functions

**Get your recent generations:**
```excel
=GET_MY_GENERATIONS()
```

Returns a table with columns:
| ID | Prompt | Status | Type | Created At |
|---|---|---|---|---|

**Check user usage:**
```excel
=GET_USER_USAGE("user-id-here")
```

Returns: `Used: 42`

### Creating Your Own Custom Functions

Open `src/index.ts` and add new functions using the API client:

```typescript
/**
 * Get list of active models
 * @customfunction
 */
export function GET_MODELS() {
  configureApi({
    baseURL: 'https://api.dheyo.ai',
    getToken: () => PropertiesService.getScriptProperties().getProperty('API_TOKEN')
  });

  const result = api.models.list({ is_active: true, limit: 10 });
  
  if (result && result.models) {
    const headers = ["Name", "Provider", "Type"];
    const rows = result.models.map((m: any) => [
      m.name,
      m.provider,
      m.model_type?.map((t: any) => t.type).join(', ')
    ]);
    return [headers, ...rows];
  }
  
  return [["Error", "No models found"]];
}
```

Then deploy:
```bash
npm run deploy
```

And use in your sheet:
```excel
=GET_MODELS()
```

## 🛠️ Development

### Available Scripts

- `npm run build` - Build the project (compile TypeScript)
- `npm run push` - Push to Google Apps Script
- `npm run deploy` - Build and push in one command
- `npm run dev` - Watch mode (auto-rebuild on file changes)

### Recommended Workflow

**For active development:**
```bash
# Terminal 1: Watch for changes
npm run dev

# Terminal 2: Push when ready to test
npm run push
```

**For quick updates:**
```bash
npm run deploy
```

### Project Structure

```
eyohsheet/
├── src/
│   ├── index.ts           # Custom functions and menu
│   ├── api-client.ts      # Auto-generated API client (50+ endpoints)
│   └── SyncPromise.ts     # Synchronous promise for custom functions
├── dist/                  # Compiled output (auto-generated)
├── swagger.yaml           # API specification
├── rollup.config.mjs      # Build configuration
└── package.json
```

## 🔌 API Client Reference

The API client (`src/api-client.ts`) is automatically generated from `swagger.yaml` and includes:

### Authentication
```typescript
api.auth.me()                          // Get current user
api.auth.googleLogin()                 // Google OAuth login
```

### Generations
```typescript
api.generations.list({ limit: 10 })    // List generations
api.generations.create(body)           // Create generation
api.generations.getById(id)            // Get by ID
api.generations.delete(id)             // Delete generation
api.generations.like(id)               // Like a generation
api.generations.promptEnhancer(body)   // Enhance prompts
```

### Models
```typescript
api.models.list({ is_active: true })   // List models
api.models.getById(id)                 // Get model details
```

### Files
```typescript
api.files.upload(formData)             // Upload file
api.files.list()                       // List files
api.files.delete(fileId)               // Delete file
```

### Admin (requires admin role)
```typescript
api.admin.users.getUsage(userId)       // Get user usage
api.admin.users.setLimits(body)        // Set user limits
api.admin.models.enable(id)            // Enable model
```

See `src/api-client.ts` for the complete list of endpoints.

## 🔄 Updating the API Client

When your API changes:

1. Update `swagger.yaml` with the new spec
2. Regenerate the client (or ask me to regenerate it)
3. Deploy:
   ```bash
   npm run deploy
   ```

## 🐛 Troubleshooting

### "Unknown function" error
- Ensure you've run `npm run deploy`
- Close and reopen your Google Sheet
- Check that the function is exported in `src/index.ts`

### "API Error 401: Unauthorized"
- Your API token may be invalid or expired
- Update it in Script Properties:
  1. Extensions → Apps Script
  2. Project Settings → Script Properties
  3. Update the `API_TOKEN` value

### Functions return errors
- Check Apps Script logs: Extensions → Apps Script → Executions
- Look for detailed error messages there

### Build fails
- Make sure all dependencies are installed: `npm install`
- Check that TypeScript syntax is valid

## 📝 Notes

- **Custom functions** in Google Sheets must be synchronous (no `async/await`)
- **Menu actions** can be asynchronous
- Keep your API token secure - never commit it to version control
- The API client uses native `UrlFetchApp` - no external dependencies needed

## 👤 Author

Udaykumar N

## 📄 License

ISC
