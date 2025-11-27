import { api } from './api-client';
import { initApi } from './config';
import { getDefaultModelByType, getModelsByType } from './model-config';
import { EYOH_CREATE_IMAGE } from './generations';

// --- MENU ACTIONS ---

export function onOpen() {
    SpreadsheetApp.getUi()
        .createMenu('EYOH')
        .addItem('Refresh Data', 'refreshData')
        .addItem('Show Generations', 'showGenerations')
        .addItem('Generate Image + Show', 'generateImageAndShow')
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

        // 2. Fetch Data
        const generations = api.generations.list({ limit: 20 });

        if (!generations || !generations.generations) {
            ui.alert('No generations found');
            return;
        }

        // 3. Clean Slate (Best for "Option 1" design consistency)
        sheet.clear();

        // 4. Prepare Data Structure
        const headers = ["ID", "Type", "Method", "Prompt", "Status", "Gen Image", "Upload Image"];
        const outputRows: any[][] = [headers]; // Start with headers

        // 5. Process each generation into rows
        generations.generations.forEach((g: any) => {
            // Filter out text generations
            if (g.type_ === 'text' || g.generation_type === 'text') return;

            const genUrls = g.urls?.generations_url || [];
            const uploadUrls = g.urls?.uploads || [];

            // If no array but public_url exists, use it
            if (genUrls.length === 0 && g.public_url) {
                genUrls.push(g.public_url);
            }

            // Determine max rows needed for this specific item
            const numGenImages = Math.max(genUrls.length, 1);
            const numUploadImages = Math.max(uploadUrls.length, 0);
            const rowsNeeded = Math.max(numGenImages, numUploadImages);

            // Base Metadata (Shared across all rows for this ID)
            const baseId = g.id || '';
            const baseType = g.type_ || '';
            const baseMethod = g.generation_method || '';
            const basePrompt = g.prompt || '';
            const baseStatus = g.status || '';

            for (let i = 0; i < rowsNeeded; i++) {
                // Logic: Only fill metadata on the first row (i===0) to look cleaner
                // Subsequent rows get empty strings for metadata columns
                const rowData = [
                    i === 0 ? baseId : "",      // Col 1
                    i === 0 ? baseType : "",    // Col 2
                    i === 0 ? baseMethod : "",  // Col 3
                    i === 0 ? basePrompt : "",  // Col 4
                    i === 0 ? baseStatus : "",  // Col 5

                    // Col 6: Generation Image Formula
                    genUrls[i] ? `=IMAGE("${genUrls[i]}")` : (i === 0 && genUrls.length === 0 ? "No Image" : ""),

                    // Col 7: Upload Image Formula
                    uploadUrls[i] ? `=IMAGE("${uploadUrls[i]}")` : (i === 0 && uploadUrls.length === 0 ? "No Upload" : "")
                ];

                outputRows.push(rowData);
            }
        });

        // 6. Write Data to Sheet (One single operation = Fast!)
        if (outputRows.length > 0) {
            const numRows = outputRows.length;
            const numCols = outputRows[0].length;

            const range = sheet.getRange(1, 1, numRows, numCols);
            range.setValues(outputRows);

            // --- 7. APPLY "OPTION 1" DESIGN ---

            // A. Sizing
            // Set all data rows (2 to end) to 150px height for images
            if (numRows > 1) {
                sheet.setRowHeights(2, numRows - 1, 150);
            }

            // Set nice column widths
            sheet.setColumnWidth(1, 100); // ID
            sheet.setColumnWidth(2, 80);  // Type
            sheet.setColumnWidth(3, 100); // Method
            sheet.setColumnWidth(4, 250); // Prompt (Wide for readability)
            sheet.setColumnWidth(5, 80);  // Status
            sheet.setColumnWidth(6, 150); // Gen Image
            sheet.setColumnWidth(7, 150); // Upload Image

            // Freeze Header
            sheet.setFrozenRows(1);

            // B. Alignment & Text
            range.setVerticalAlignment("middle");
            range.setHorizontalAlignment("center");
            // Left align the Prompt column (Col 4) and wrap text
            sheet.getRange(2, 4, numRows - 1, 1)
                .setHorizontalAlignment("left")
                .setWrap(true);

            // C. Header Styling
            const headerRange = sheet.getRange(1, 1, 1, numCols);
            headerRange.setBackground("#4a86e8"); // Professional Blue
            headerRange.setFontColor("#ffffff");  // White Text
            headerRange.setFontWeight("bold");
            headerRange.setFontSize(11);

            // D. Borders (Grid lines)
            range.setBorder(true, true, true, true, true, true, "#d9d9d9", SpreadsheetApp.BorderStyle.SOLID);
        }

        ui.alert(`Refreshed ${generations.generations.length} generations!`);

    } catch (e: any) {
        SpreadsheetApp.getUi().alert('Error: ' + e.message);
    }
}

export function generateImageAndShow() {
    generateImageAndShowAsync().catch(err => console.error(err));
}

async function generateImageAndShowAsync() {
    initApi();
    const ui = SpreadsheetApp.getUi();

    const promptResp = ui.prompt('Create Image', 'Enter your prompt:', ui.ButtonSet.OK_CANCEL);
    if (promptResp.getSelectedButton() !== ui.Button.OK) return;

    const prompt = promptResp.getResponseText().trim();
    if (!prompt) {
        ui.alert('Prompt is required.');
        return;
    }

    // Resolve available text-to-image models
    const imageModels = getModelsByType('image').filter((m: any) =>
        Array.isArray(m.model_type) && m.model_type.some((t: any) => t.type === 'text-to-image' && t.is_active)
    );

    if (!imageModels.length) {
        ui.alert('No text-to-image models are currently available. Please check EYOH_GET_MODELS().');
        return;
    }

    const defaultModel = getDefaultModelByType('image');
    const optionsText = imageModels
        .map((m: any, idx: number) => `${idx + 1}. ${m.display_name} (${m.name})`)
        .join('\n');

    const modelResp = ui.prompt(
        'Select Image Model',
        'Choose a model number from the list below, or leave blank for the default.\n\n' +
        optionsText +
        `\n\nDefault: ${defaultModel.display_name} (${defaultModel.name})`,
        ui.ButtonSet.OK_CANCEL
    );

    if (modelResp.getSelectedButton() !== ui.Button.OK) return;

    const modelInput = modelResp.getResponseText().trim();
    let selectedModel: any = defaultModel;

    if (modelInput) {
        const asIndex = parseInt(modelInput, 10);
        if (!isNaN(asIndex) && asIndex >= 1 && asIndex <= imageModels.length) {
            selectedModel = imageModels[asIndex - 1];
        } else {
            const byIdentifier = imageModels.find(
                (m: any) =>
                    m.id === modelInput ||
                    m.name === modelInput ||
                    m.display_name === modelInput
            );
            if (byIdentifier) {
                selectedModel = byIdentifier;
            } else {
                ui.alert('Invalid selection. Using default image model.');
            }
        }
    }

    // 1. Create the generation with the selected model
    const result = EYOH_CREATE_IMAGE(prompt, selectedModel.name);

    // Optional: show the ID / error
    ui.alert(String(result));

    // 2. Refresh the visual generations table
    await showGenerationsAsync();
}


