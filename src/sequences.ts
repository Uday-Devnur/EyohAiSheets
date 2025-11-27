import { api } from './api-client';
import { initApi } from './config';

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

        const headers = ["ID", "Name", "Type"];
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


