import { SyncPromise } from './SyncPromise';
import { api, configureApi } from './api-client';

// --- FEATURE 1: Custom Formula (MUST BE SYNC) ---

/**
 * Fetches user usage data directly in a cell.
 * @param {string} userId The user ID to lookup.
 * @return {string} The usage count formatted as text.
 * @customfunction
 */
export function GET_USER_USAGE(userId: string): string {
    if (!userId) return "Please provide a user ID";

    try {
        // Configure API
        configureApi({
            baseURL: 'https://api.dheyo.ai',
            getToken: () => PropertiesService.getScriptProperties().getProperty('API_TOKEN')
        });

        const result = api.users.getUsage(userId);

        if (result && result.plan_usage && result.plan_usage.image_generations) {
            return `Used: ${result.plan_usage.image_generations.count}`;
        }
        return "No usage data found";

    } catch (err: any) {
        return "Error: " + err.message;
    }
}

/**
 * Fetches the user's recent generations with images displayed directly in cells.
 * @return {string[][]} A table of generations (ID, Type, Generation Method, Prompt, Status, Gen URL, Uploads).
 * @customfunction
 */
export function GET_MY_GENERATIONS(): string[][] {
    try {
        // Configure API
        configureApi({
            baseURL: 'https://api.dheyo.ai',
            getToken: () => PropertiesService.getScriptProperties().getProperty('API_TOKEN')
        });

        const result = api.generations.list({ limit: 10 });

        if (result && result.generations) {
            const headers = ["ID", "Type", "Generation Method", "Prompt", "Status", "Gen URL", "Uploads"];
            const rows: string[][] = [];

            result.generations.forEach((g: any) => {
                const generationUrls = g.urls?.generations_url || [];
                const uploads = g.urls?.uploads || [];

                // If there are generation URLs or uploads, create a row for each
                const maxLength = Math.max(generationUrls.length, uploads.length, 1);

                for (let i = 0; i < maxLength; i++) {
                    const genUrl = generationUrls[i];
                    const uploadUrl = uploads[i];

                    rows.push([
                        i === 0 ? g.id : '', // Show ID only on first row
                        i === 0 ? (g.type_ || g.generation_type || "unknown") : '',
                        i === 0 ? (g.generation_method || '') : '',
                        i === 0 ? (g.prompt || '') : '',
                        i === 0 ? g.status : '',
                        genUrl ? `=IMAGE("${genUrl}")` : '',
                        uploadUrl ? `=IMAGE("${uploadUrl}")` : ''
                    ]);
                }
            });

            return [headers, ...rows];
        }

        return [["Error", "No generations found", "", "", "", "", ""]];

    } catch (err: any) {
        return [["Error", err.message, "", "", "", "", ""]];
    }
}

// --- FEATURE 2: Menu Action (CAN BE ASYNC) ---

export function onOpen() {
    SpreadsheetApp.getUi()
        .createMenu('Dwarpaal')
        .addItem('Refresh Data', 'refreshData')
        .addToUi();
}

export function refreshData() {
    refreshDataAsync().catch(err => console.error(err));
}

async function refreshDataAsync() {
    const ui = SpreadsheetApp.getUi();
    try {
        // Configure API
        configureApi({
            baseURL: 'https://api.dheyo.ai',
            getToken: () => PropertiesService.getScriptProperties().getProperty('API_TOKEN')
        });

        const me = api.auth.me();
        if (me && me.name) {
            ui.alert(`Hello, ${me.name}!`);
        } else {
            ui.alert('Could not fetch user profile.');
        }
    } catch (e: any) {
        ui.alert('Error: ' + e.message);
    }
}