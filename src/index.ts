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
 * Fetches the user's recent generations with image URLs.
 * Note: Returns URLs only. Use the menu "Dwarpaal > Show Generations with Images" to display actual images.
 * @return {string[][]} A table of generations (ID, Type, Generation Method, Prompt, Status, Gen URL, Uploads).
 * @customfunction
 */
export function getem(): string[][] {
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
                        genUrl || '', // Just the URL
                        uploadUrl || '' // Just the URL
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

/**
 * Fetches generations and displays them with images in the active sheet.
 * This is a menu action that writes data directly to cells with IMAGE formulas.
 */
export function showGenerationsWithImages() {
    try {
        const sheet = SpreadsheetApp.getActiveSheet();
        const ui = SpreadsheetApp.getUi();
        
        // Ask user where to place the data
        const response = ui.alert(
            'Show Generations with Images',
            'This will insert your recent generations starting at cell A1. Continue?',
            ui.ButtonSet.YES_NO
        );
        
        if (response !== ui.Button.YES) {
            return;
        }
        
        // Configure API
        configureApi({
            baseURL: 'https://api.dheyo.ai',
            getToken: () => PropertiesService.getScriptProperties().getProperty('API_TOKEN')
        });

        const result = api.generations.list({ limit: 10 });

        if (!result || !result.generations) {
            ui.alert('No generations found');
            return;
        }

        // Clear existing content
        sheet.clear();
        
        // Write headers
        const headers = ["ID", "Type", "Generation Method", "Prompt", "Status", "Gen URL", "Uploads"];
        sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
        sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
        
        let currentRow = 2;
        
        result.generations.forEach((g: any) => {
            const generationUrls = g.urls?.generations_url || [];
            const uploads = g.urls?.uploads || [];
            const maxLength = Math.max(generationUrls.length, uploads.length, 1);

            for (let i = 0; i < maxLength; i++) {
                const genUrl = generationUrls[i];
                const uploadUrl = uploads[i];

                // Write text values for first 5 columns
                sheet.getRange(currentRow, 1).setValue(i === 0 ? g.id : '');
                sheet.getRange(currentRow, 2).setValue(i === 0 ? (g.type_ || g.generation_type || "unknown") : '');
                sheet.getRange(currentRow, 3).setValue(i === 0 ? (g.generation_method || '') : '');
                sheet.getRange(currentRow, 4).setValue(i === 0 ? (g.prompt || '') : '');
                sheet.getRange(currentRow, 5).setValue(i === 0 ? g.status : '');
                
                // Write IMAGE formulas for URLs (columns 6 and 7)
                if (genUrl) {
                    sheet.getRange(currentRow, 6).setFormula(`=IMAGE("${genUrl}")`);
                }
                if (uploadUrl) {
                    sheet.getRange(currentRow, 7).setFormula(`=IMAGE("${uploadUrl}")`);
                }
                
                currentRow++;
            }
        });
        
        // Auto-resize columns
        sheet.autoResizeColumns(1, 5);
        
        // Set image columns to a reasonable width
        sheet.setColumnWidth(6, 200);
        sheet.setColumnWidth(7, 200);
        
        // Set row heights for better image display
        sheet.setRowHeights(2, currentRow - 2, 150);
        
        ui.alert('Success!', `Loaded ${result.generations.length} generations with images.`, ui.ButtonSet.OK);
        
    } catch (err: any) {
        SpreadsheetApp.getUi().alert('Error: ' + err.message);
    }
}

// --- FEATURE 2: Menu Action (CAN BE ASYNC) ---

export function onOpen() {
    SpreadsheetApp.getUi()
        .createMenu('Dwarpaal')
        .addItem('Show Generations with Images', 'showGenerationsWithImages')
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