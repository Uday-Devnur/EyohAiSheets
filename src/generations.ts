import { api } from './api-client';
import { getDefaultModelByType, getModelByIdentifier, buildGenerationRequest } from './model-config';
import { initApi } from './config';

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


