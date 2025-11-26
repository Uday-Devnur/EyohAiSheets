import { SyncPromise } from './SyncPromise';
import { api, configureApi } from './api-client';
import { getDefaultModelByType, getModelByName, buildGenerationRequest } from './model-config';

// --- CONFIGURATION ---
function initApi() {
    configureApi({
        baseURL: 'https://api.dheyo.ai',
        getToken: () => PropertiesService.getScriptProperties().getProperty('API_TOKEN')
    });
}

// --- CUSTOM FUNCTIONS ---

/**
 * Fetches user usage data directly in a cell.
 * @param {string} userId The user ID to lookup.
 * @return {string} The usage count formatted as text.
 * @customfunction
 */
export function GET_USER_USAGE(userId: string): string {
    if (!userId) return "Please provide a user ID";

    try {
        initApi();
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
 * Fetches the user's recent generations.
 * @return {string[][]} A table of generations (ID, Prompt, Status, Type).
 * @customfunction
 */
export function GET_MY_GENERATIONS(): string[][] {
    try {
        initApi();
        const result = api.generations.list({ limit: 10 });

        if (result && result.generations) {
            const headers = ["ID", "Type", "Generation Method", "Prompt", "Status", "Generations", "Uploads"];
            const rows: string[][] = [];

            result.generations.forEach((g: any) => {
                const genUrls = g.urls?.generations_url?.join('\n') || g.public_url || '';
                const uploads = g.urls?.uploads?.join('\n') || '';

                rows.push([
                    g.id || '',
                    g.output_type || '',
                    g.generation_method || '',
                    g.prompt || '',
                    g.status || '',
                    genUrls,
                    uploads
                ]);
            });

            return [headers, ...rows];
        }

        return [["Error", "No generations found"]];

    } catch (err: any) {
        return [["Error", err.message]];
    }
}

/**
 * Create a text-to-image generation
 * @param {string} prompt The text prompt
 * @return {string} Generation ID or error message
 * @customfunction
 */
export function CREATE_IMAGE(prompt: string): string {
    if (!prompt) return "Please provide a prompt";

    try {
        initApi();

        // Get default image model
        const model = getDefaultModelByType('image');

        // Build generation request
        const request = buildGenerationRequest(model, prompt, {
            width: 1024,
            height: 1024
        });

        // Create generation
        const result = api.generations.create(request);

        if (result && result.id) {
            return `Created: ${result.id}`;
        }
        return "Generation created but no ID returned";

    } catch (err: any) {
        return "Error: " + err.message;
    }
}

/**
 * Create a text-to-video generation
 * @param {string} prompt The text prompt
 * @return {string} Generation ID or error message
 * @customfunction
 */
export function CREATE_VIDEO(prompt: string): string {
    if (!prompt) return "Please provide a prompt";

    try {
        initApi();

        // Get default video model (Veo 3.0 Fast Preview)
        const model = getDefaultModelByType('video');

        // Build generation request
        const request = buildGenerationRequest(model, prompt, {
            width: 1280,
            height: 720,
            num_frames: 81,
            fps: 24
        });

        // Create generation
        const result = api.generations.create(request);

        if (result && result.id) {
            return `Created: ${result.id}`;
        }
        return "Generation created but no ID returned";

    } catch (err: any) {
        return "Error: " + err.message;
    }
}

/**
 * Get list of available models
 * @return {string[][]} Table of models
 * @customfunction
 */
export function GET_MODELS(): string[][] {
    try {
        initApi();
        const result = api.models.list({ is_active: true });

        if (result && result.models) {
            const headers = ["Name", "Provider", "Type", "Description"];
            const rows = result.models.map((m: any) => [
                m.display_name || m.name,
                m.provider || '',
                m.model_type?.map((t: any) => t.type).join(', ') || '',
                m.description || ''
            ]);
            return [headers, ...rows];
        }

        return [["Error", "No models found"]];
    } catch (err: any) {
        return [["Error", err.message]];
    }
}

// --- MENU ACTIONS ---

export function onOpen() {
    SpreadsheetApp.getUi()
        .createMenu('Dwarpaal')
        .addItem('Refresh Data', 'refreshData')
        .addItem('Show Generations', 'showGenerations')
        .addToUi();
}

export function refreshData() {
    refreshDataAsync().catch(err => console.error(err));
}

async function refreshDataAsync() {
    const ui = SpreadsheetApp.getUi();
    try {
        initApi();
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

export function showGenerations() {
    showGenerationsAsync().catch(err => console.error(err));
}

async function showGenerationsAsync() {
    try {
        initApi();
        
        const sheet = SpreadsheetApp.getActiveSheet();
        const ui = SpreadsheetApp.getUi();
        
        const result = ui.alert(
            'Show Generations',
            'This will refresh the generations data. Continue?',
            ui.ButtonSet.YES_NO
        );
        
        if (result !== ui.Button.YES) {
            return;
        }
        
        const generations = api.generations.list({ limit: 20 });
        
        if (!generations || !generations.generations) {
            ui.alert('No generations found');
            return;
        }
        
        // Clear only data (preserve headers and formatting)
        const lastRow = sheet.getLastRow();
        if (lastRow > 1) {
            sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).clearContent();
        }
        
        // Process each generation
        let currentRow = 2;
        generations.generations.forEach((g: any) => {
            // Filter out text generations
            if (g.type_ === 'text' || g.generation_type === 'text') {
                return;
            }

            // Get URLs
            const genUrls = g.urls?.generations_url || [];
            const uploadUrls = g.urls?.uploads || [];
            const genUrl = genUrls[0] || g.public_url || '';
            const uploadUrl = uploadUrls[0] || '';
            
            // Write basic data (columns 1-5)
            sheet.getRange(currentRow, 1).setValue(g.id || '');
            sheet.getRange(currentRow, 2).setValue(g.type_ || '');
            sheet.getRange(currentRow, 3).setValue(g.generation_method || '');
            sheet.getRange(currentRow, 4).setValue(g.prompt || '');
            sheet.getRange(currentRow, 5).setValue(g.status || '');
            
            // Insert IMAGE formulas for generated image (column 6)
            if (genUrl) {
                sheet.getRange(currentRow, 6).setFormula(`=IMAGE("${genUrl}")`);
            } else {
                sheet.getRange(currentRow, 6).setValue('No image');
            }
            
            // Insert IMAGE formulas for upload image (column 7)
            if (uploadUrl) {
                sheet.getRange(currentRow, 7).setFormula(`=IMAGE("${uploadUrl}")`);
            } else {
                sheet.getRange(currentRow, 7).setValue('No upload');
            }
            
            // Set row height for images to be visible (optional - can be removed if user wants full control)
            // sheet.setRowHeight(currentRow, 150); 
            
            currentRow++;
        });
        
        ui.alert(`Refreshed ${currentRow - 2} generations!`);
        
    } catch (e: any) {
        SpreadsheetApp.getUi().alert('Error: ' + e.message);
    }
}