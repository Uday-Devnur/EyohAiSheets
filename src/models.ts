import { api } from './api-client';
import { initApi } from './config';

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


