import { SyncPromise } from './SyncPromise';
import { api, configureApi } from './api-client';
import { getDefaultModelByType, getModelByIdentifier, buildGenerationRequest, getModelsByType } from './model-config';

// --- CONFIGURATION ---
function initApi() {
    configureApi({
        baseURL: 'https://api.dheyo.ai',
        getToken: () => PropertiesService.getScriptProperties().getProperty('API_TOKEN')
    });
}

// --- CUSTOM FUNCTIONS ---



/**
 * Fetches the user's recent generations.
 * @return {string[][]} A table of generations (ID, Prompt, Status, Type).
 * @customfunction
 */
export function EYOH_GET_MY_GENERATIONS(): string[][] {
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
/**
 * Create a custom generation with full control.
 * Returns a single-row table with the same columns as EYOH_GET_MY_GENERATIONS:
 * [ID, Type, Generation Method, Prompt, Status, Generations, Uploads]
 *
 * @param {string} prompt The text prompt
 * @param {string} model The model name (e.g. fal-ai/qwen-image)
 * @param {string} type The generation type (e.g. text-to-image)
 * @param {string} optionsJson Optional JSON string for extra parameters
 * @return {string[][] | string} A single-row table or an error string
 * @customfunction
 */
export function EYOH_GENERATE_CUSTOM(prompt: string, model: string, type: string, optionsJson: string = "{}"): any {
    if (!prompt) return "Please provide a prompt";
    if (!model) return "Please provide a model name";
    if (!type) return "Please provide a generation type";

    try {
        initApi();

        let options = {};
        try {
            if (optionsJson) options = JSON.parse(optionsJson);
        } catch (e) {
            return "Error parsing options JSON";
        }

        const request = {
            prompt,
            model,
            generation_type: type,
            title: prompt.substring(0, 100),
            n: 1,
            upload_ids: [],
            keep_aspect_ratio: true,
            ...options
        };

        const result = api.generations.create(request);

        if (result && result.generation_id) {
            try {
                const generationId = result.generation_id as string;

                // Short polling loop (~10–15s max) to give the job a chance to complete.
                // While this runs, Sheets will naturally show its own "Loading..." state.
                const maxWaitMs = 15000; // ~15 seconds total
                const pollIntervalMs = 1500; // 1.5 seconds between checks
                const start = Date.now();

                let g = api.generations.getById(generationId);

                while (g && g.status !== 'completed' && (Date.now() - start) < maxWaitMs) {
                    Utilities.sleep(pollIntervalMs);
                    g = api.generations.getById(generationId);
                }

                // Match the row shape from EYOH_GET_MY_GENERATIONS:
                // [ID, Type, Generation Method, Prompt, Status, Generations, Uploads]
                const genUrls =
                    (g && g.urls && Array.isArray(g.urls.generations_url) && g.urls.generations_url.length > 0
                        ? g.urls.generations_url.join('\n')
                        : (g && g.public_url) || '') || '';
                const uploads =
                    g && g.urls && Array.isArray(g.urls.uploads) && g.urls.uploads.length > 0
                        ? g.urls.uploads.join('\n')
                        : '';

                let status = (g && g.status) || 'pending';
                if (status !== 'completed') {
                    // Hint the user how to refresh a single generation later
                    status = `${status} (may still be processing; later you can use =EYOH_GET_GENERATION_BY_ID(ID) with this ID)`;
                }

                const row: string[] = [
                    (g && g.id) || generationId || '',
                    (g && g.output_type) || '',
                    (g && g.generation_method) || '',
                    (g && g.prompt) || request.prompt || '',
                    status,
                    genUrls,
                    uploads
                ];

                // Return a single row (2D array) so it spills across the same row in Sheets
                return [row];
            } catch (fetchErr: any) {
                // If fetching details fails, at least return the created ID with error info
                return `Created: ${result.generation_id} (but failed to fetch details: ${fetchErr.message})`;
            }
        }
        return "Generation created but no ID returned: " + JSON.stringify(result);

    } catch (err: any) {
        return "Error: " + err.message;
    }
}

/**
 * Create a text-to-image generation.
 * Uses only models that support "text-to-image" as defined in model-config.ts.
 *
 * @param {string} prompt The text prompt
 * @param {string} [modelIdentifier] Optional model ID or name from model-config (must support text-to-image)
 * @return {string} Generation ID or error message
 * @customfunction
 */
export function EYOH_CREATE_IMAGE(prompt: string, modelIdentifier?: string): string {
    if (!prompt) return "Please provide a prompt";

    try {
        initApi();

        // Resolve model from model-config.ts
        // If a modelIdentifier is provided, use that; otherwise use the default image model.
        let model = getDefaultModelByType('image');

        if (modelIdentifier) {
            const resolved = getModelByIdentifier(modelIdentifier);
            if (!resolved) {
                return `Unknown model: ${modelIdentifier}. Use EYOH_GET_MODELS() to see available models.`;
            }

            const supportsTextToImage = resolved.model_type?.some(
                (t: any) => t.type === 'text-to-image' && t.is_active
            );
            if (!supportsTextToImage) {
                return `Model "${modelIdentifier}" does not support text-to-image generations.`;
            }

            model = resolved;
        }

        // Build generation request
        const request = buildGenerationRequest(model, prompt, {
            width: 1024,
            height: 1024
        });

        // Create generation
        const result = api.generations.create(request);

        if (result && result.generation_id) {
            return `Created: ${result.generation_id}`;
        }
        return "Generation created but no ID returned";

    } catch (err: any) {
        return "Error: " + err.message;
    }
}

/**
 * Create a text-to-video generation
 * @param {string} prompt The text prompt
 * @param {string} [modelIdentifier] Optional model ID or name from model-config (must support text-to-video)
 * @return {string} Generation ID or error message
 * @customfunction
 */
export function EYOH_CREATE_VIDEO(prompt: string, modelIdentifier?: string): string {
    if (!prompt) return "Please provide a prompt";

    try {
        initApi();

        // Get default video model (Veo 3.0 Fast Preview)
        let model = getDefaultModelByType('video');

        if (modelIdentifier) {
            const resolved = getModelByIdentifier(modelIdentifier);
            if (!resolved) {
                return `Unknown model: ${modelIdentifier}. Use EYOH_GET_MODELS() to see available models.`;
            }

            const supportsTextToVideo = resolved.model_type?.some(
                (t: any) => t.type === 'text-to-video' && t.is_active
            );
            if (!supportsTextToVideo) {
                return `Model "${modelIdentifier}" does not support text-to-video generations.`;
            }

            model = resolved;
        }

        // Build generation request
        const request = buildGenerationRequest(model, prompt, {
            width: 1280,
            height: 720,
            num_frames: 81,
            fps: 24
        });

        // Create generation
        const result = api.generations.create(request);

        if (result && result.generation_id) {
            return `Created: ${result.generation_id}`;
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
export function EYOH_GET_MODELS(): string[][] {
    try {
        initApi();
        const result = api.models.list({ is_active: true });

        if (result && result.models) {
            const headers = ["Name", "Provider", "Type", "Description"];
            const rows = result.models.map((m: any) => [
                m.name,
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

/**
 * Get list of the authenticated user's sequences.
 * Returns a table with columns: [ID, Name, Description, Type, Created At, Updated At]
 *
 * @return {string[][]} Table of sequences or an error row
 * @customfunction
 */
export function EYOH_GET_SEQUENCES(): string[][] {
    try {
        initApi();
        const response = api.sequences.list();
        const sequences = Array.isArray(response)
            ? response
            : (response && Array.isArray((response as any).sequences))
                ? (response as any).sequences
                : [];

        if (!sequences.length) {
            return [["Error", "No sequences found"]];
        }

        const headers = ["ID", "Name",  "Type"];
        const rows = sequences.map((seq: any) => [
            seq.id || '',
            seq.name || '',
            // seq.description || '',
            seq.type_ || '',
            // seq.created_at || '',
            // seq.updated_at || ''
        ]);

        return [headers, ...rows];
    } catch (err: any) {
        return [["Error", err.message]];
    }
}

/**
 * Get all generations for a specific sequence.
 * Returns a table with columns:
 * [Sequence ID, Sequence Name, Generation ID, Type, Generation Method, Prompt, Status, Generations, Uploads, Created At]
 *
 * @param {string} sequenceId The sequence ID to fetch
 * @return {string[][] | string} Table of generations or an error string
 * @customfunction
 */
export function EYOH_GET_SEQUENCE_GENERATIONS(sequenceId: string): any {
    if (!sequenceId) return "Please provide a sequence ID";

    try {
        initApi();
        const sequence = api.sequences.getById(sequenceId);

        if (!sequence) {
            return "Error: Sequence not found";
        }

        // --- 1. Sequence Header Section ---
        const sequenceHeaders = [
            "Sequence ID",
            "Sequence Name",
            "Type",
            "Created At",
            "Updated At"
        ];

        const sequenceRow = [
            (sequence as any).id || sequenceId,
            (sequence as any).name || '',
            (sequence as any).type_ || '',
            (sequence as any).created_at || '',
            (sequence as any).updated_at || ''
        ];

        // --- 2. Generations Table Section ---
        const generations = Array.isArray((sequence as any).generations)
            ? (sequence as any).generations
            : [];

        const generationHeaders = [
            "Generation ID",
            "Type",
            "Generation Method",
            "Model",
            "Prompt",
            "Status",
            "Generations URLs",
            "Upload URLs",
            "Created At"
        ];

        const collectFromUrlArray = (value: any): string[] => {
            if (!Array.isArray(value) || !value.length) return [];
            return value.filter((entry) => typeof entry === 'string' && entry.trim()).map((entry) => entry.trim());
        };

        const collectGenerationUrls = (g: any): string => {
            const urls = collectFromUrlArray(g?.urls?.generations_url);
            const unique = Array.from(new Set(urls));
            return unique.join('\n');
        };

        const collectUploadUrls = (g: any): string => {
            const urls = collectFromUrlArray(g?.urls?.uploads);
            const unique = Array.from(new Set(urls));
            return unique.join('\n');
        };

        const generationRows = generations.map((g: any) => {
            const req = g.request || {};
            const urls = g.urls || {};

            // 1. Extract Prompt (Nested in request or at root)
            const rawPrompt = req.prompt || g.prompt || '';
            const prompt = typeof rawPrompt === 'string' ? rawPrompt.replace(/\r?\n/g, ' ') : '';

            // 2. Extract Model (Nested in request or at root)
            const model = req.model || g.model || '';

            // 3. Extract Type/Method
            // 'type_' is usually "image"/"video", 'generation_type' is "text-to-image"
            const type = g.type_ || req.media_type || ''; 
            const method = req.generation_type || g.generation_method || '';

            // 4. Extract Generation URLs
            // Priority: urls.generations_url[] -> request.public_url -> g.public_url
            const genUrlsStr = collectGenerationUrls({ ...g, request: req, urls });

            // 5. Extract Upload URLs
            const uploadUrlsStr = collectUploadUrls({ ...g, request: req, urls });

            return [
                g.id || '',
                type,
                method,
                model,
                prompt,
                g.status || '',
                genUrlsStr,
                uploadUrlsStr,
                g.created_at || ''
            ];
        });

        // Fallback row if no generations exist
        if (!generationRows.length) {
            generationRows.push(['', '', '', '', '', 'No generations found', '', '', '']);
        }

        // Return combined array (Sequence info on top, then an empty row, then Generations table)
        return [
            sequenceHeaders,
            sequenceRow,
            ["", "", "", "", "", "", "", "", ""], // Spacer row
            generationHeaders,
            ...generationRows
        ];

    } catch (err: any) {
        return "Error: " + err.message;
    }
}

/**
 * Get a single generation by ID.
 * Returns a single-row table with columns:
 * [ID, Prompt, Model, Generations, Uploads]
 *
 * @param {string} generationId The generation ID to look up
 * @return {string[][] | string} A single-row table or an error string
 * @customfunction
 */
export function EYOH_GET_GENERATION_BY_ID(generationId: string): any {
    if (!generationId) return "Please provide a generation ID";

    try {
        initApi();
        const g = api.generations.getById(generationId);

        if (!g) {
            return "Error: Generation not found";
        }

        // Build URL strings
        const genUrls =
            (g && g.urls && Array.isArray(g.urls.generations_url) && g.urls.generations_url.length > 0
                ? g.urls.generations_url.join('\n')
                : (g && g.public_url) || '') || '';

        const uploads =
            g && g.urls && Array.isArray(g.urls.uploads) && g.urls.uploads.length > 0
                ? g.urls.uploads.join('\n')
                : '';

        // Headers: [ID, Prompt, Model, Generations, Uploads]
        const headers: string[] = ["ID", "Prompt", "Model", "Generations", "Uploads"];
        const row: string[] = [
            g.id || generationId || '',
            g.prompt || '',
            // Prefer explicit model field; fall back to generation_method if model is missing
            (g as any).model || (g as any).model_name || '',
            genUrls,
            uploads
        ];

        return [headers, row];
    } catch (err: any) {
        return "Error: " + err.message;
    }
}

/**
 * Enhance a prompt using Dheyo's prompt_enhancer.
 * Returns only the enhanced prompt string so it fits in a single cell.
 *
 * @param {string} prompt The original prompt to enhance
 * @param {string} [mediaType] Optional media type ("image" or "video"), defaults to "image"
 * @return {string} The enhanced prompt or an error message
 * @customfunction
 */
export function EYOH_ENHANCE_PROMPT(prompt: string, mediaType: string = "image"): string {
    if (!prompt) return "Please provide a prompt";

    try {
        initApi();

        const body = {
            prompt,
            generation_type: "prompt-enhancement",
            model: null,
            upload_ids: [] as string[],
            media_type: mediaType || "image",
            trigger_words: null
        };

        const result = api.generations.promptEnhancer(body as any);

        const enhanced =
            (result &&
                result.service_response &&
                (result.service_response as any).enhanced_prompt) ||
            "";

        return enhanced || prompt;
    } catch (err: any) {
        return "Error: " + err.message;
    }
}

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

        // 1. Confirmation
        // const result = ui.alert(
        //     'Show Generations',
        //     'This will refresh the generations data and re-apply formatting. Continue?',
        //     ui.ButtonSet.YES_NO
        // );

        // if (result !== ui.Button.YES) return;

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

            // E. Row Banding (Alternating Colors)
            // Remove old banding just in case
            // const bandings = sheet.getRange(1, 1, sheet.getMaxRows(), numCols).getBandings();
            // bandings.forEach(b => b.remove());
            // // Apply new banding
            // range.applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY);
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

