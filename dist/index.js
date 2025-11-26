var GasEntry = (function (exports) {
    'use strict';

    // Auto-generated API client from swagger.yaml
    // Simple API client for Google Apps Script - uses UrlFetchApp directly
    let config = {
        baseURL: 'https://api.dheyo.ai'
    };
    function configureApi(newConfig) {
        config = newConfig;
    }
    function makeRequest(endpoint, options = {}) {
        const url = `${config.baseURL}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            ...(options.headers || {})
        };
        if (config.getToken) {
            const token = config.getToken();
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }
        }
        const params = {
            ...options,
            headers,
            muteHttpExceptions: true
        };
        const response = UrlFetchApp.fetch(url, params);
        const responseCode = response.getResponseCode();
        const responseText = response.getContentText();
        if (responseCode >= 200 && responseCode < 300) {
            try {
                return JSON.parse(responseText);
            }
            catch {
                return responseText;
            }
        }
        else {
            throw new Error(`API Error ${responseCode}: ${responseText}`);
        }
    }
    function buildQueryString(params) {
        const filtered = Object.entries(params).filter(([_, v]) => v !== undefined && v !== null);
        return filtered.length > 0
            ? '?' + filtered.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join('&')
            : '';
    }
    // API Client organized by resource
    const api = {
        auth: {
            googleLogin: () => makeRequest('/v1/auth/google', { method: 'get' }),
            googleCallback: (body) => makeRequest('/v1/auth/google/callback', {
                method: 'post',
                payload: JSON.stringify(body)
            }),
            me: () => makeRequest('/v1/auth/me', { method: 'get' }),
        },
        users: {
            accountStatus: () => makeRequest('/v1/users/account_status', { method: 'get' }),
            getUsage: (userId) => makeRequest(`/v1/users/${userId}/usage`, { method: 'get' }),
        },
        apiKeys: {
            create: (body) => makeRequest('/v1/api-keys', {
                method: 'post',
                payload: JSON.stringify(body)
            }),
            list: () => makeRequest('/v1/api-keys', { method: 'get' }),
            delete: (id) => makeRequest(`/v1/api-keys/${id}`, { method: 'delete' }),
        },
        labels: {
            getGenerations: (params) => makeRequest(`/v1/labels/generations${buildQueryString(params || {})}`, { method: 'get' }),
        },
        generations: {
            create: (body) => makeRequest('/v1/generations', {
                method: 'post',
                payload: JSON.stringify(body)
            }),
            list: (params) => makeRequest(`/v1/generations${buildQueryString(params || {})}`, { method: 'get' }),
            getById: (id) => makeRequest(`/v1/generations/${id}`, { method: 'get' }),
            delete: (id) => makeRequest(`/v1/generations/${id}`, { method: 'delete' }),
            getPublic: (id) => makeRequest(`/v1/generations/${id}/public`, { method: 'get' }),
            like: (id) => makeRequest(`/v1/generations/${id}/like`, { method: 'post' }),
            unlike: (id) => makeRequest(`/v1/generations/${id}/like`, { method: 'delete' }),
            getLikesCount: (id) => makeRequest(`/v1/generations/${id}/likes/count`, { method: 'get' }),
            listLiked: (params) => makeRequest(`/v1/users/me/liked-generations${buildQueryString(params || {})}`, { method: 'get' }),
            editImage: (body) => makeRequest('/v1/generations/edit_image', {
                method: 'post',
                payload: JSON.stringify(body)
            }),
            getEditedImages: (generationId, sequenceId) => makeRequest(`/v1/generations/edit_image/${generationId}/${sequenceId}`, { method: 'get' }),
            promptEnhancer: (body) => makeRequest('/v1/generations/prompt_enhancer', {
                method: 'post',
                payload: JSON.stringify(body)
            }),
            captioning: (body) => makeRequest('/v1/generations/captioning', {
                method: 'post',
                payload: JSON.stringify(body)
            }),
            createHuman: (body) => makeRequest('/v1/generations/human', {
                method: 'post',
                payload: JSON.stringify(body)
            }),
        },
        models: {
            list: (params) => makeRequest(`/v1/models${buildQueryString(params || {})}`, { method: 'get' }),
            getById: (id) => makeRequest(`/v1/models/${id}`, { method: 'get' }),
        },
        files: {
            upload: (formData) => makeRequest('/v1/files', {
                method: 'post',
                payload: formData,
                contentType: 'multipart/form-data'
            }),
            list: () => makeRequest('/v1/files', { method: 'get' }),
            delete: (fileId) => makeRequest(`/v1/files/${fileId}`, { method: 'delete' }),
            checkExists: (fileHash) => makeRequest(`/v1/files/hash/${fileHash}`, { method: 'get' }),
        },
        datasets: {
            create: (body) => makeRequest('/v1/datasets', {
                method: 'post',
                payload: JSON.stringify(body)
            }),
            list: (params) => makeRequest(`/v1/datasets${buildQueryString(params || {})}`, { method: 'get' }),
            getById: (datasetId) => makeRequest(`/v1/datasets/${datasetId}`, { method: 'get' }),
            update: (datasetId, body) => makeRequest(`/v1/datasets/${datasetId}`, {
                method: 'patch',
                payload: JSON.stringify(body)
            }),
            delete: (datasetId) => makeRequest(`/v1/datasets/${datasetId}`, { method: 'delete' }),
            records: {
                create: (datasetId, body) => makeRequest(`/v1/datasets/${datasetId}/records`, {
                    method: 'post',
                    payload: JSON.stringify(body)
                }),
                list: (datasetId, params) => makeRequest(`/v1/datasets/${datasetId}/records${buildQueryString(params || {})}`, { method: 'get' }),
                update: (datasetId, recordId, body) => makeRequest(`/v1/datasets/${datasetId}/records/${recordId}`, {
                    method: 'patch',
                    payload: JSON.stringify(body)
                }),
                delete: (datasetId, recordId) => makeRequest(`/v1/datasets/${datasetId}/records/${recordId}`, { method: 'delete' }),
            }
        },
        sequences: {
            list: () => makeRequest('/v1/sequences', { method: 'get' }),
            create: (body) => makeRequest('/v1/sequences', {
                method: 'post',
                payload: JSON.stringify(body)
            }),
            getById: (sequenceId) => makeRequest(`/v1/sequences/${sequenceId}`, { method: 'get' }),
            update: (sequenceId, body) => makeRequest(`/v1/sequences/${sequenceId}`, {
                method: 'patch',
                payload: JSON.stringify(body)
            }),
            delete: (sequenceId) => makeRequest(`/v1/sequences/${sequenceId}`, { method: 'delete' }),
            listDatasets: (sequenceId, params) => makeRequest(`/v1/sequences/${sequenceId}/datasets${buildQueryString(params || {})}`, { method: 'get' }),
            addGenerations: (sequenceId, body) => makeRequest(`/v1/sequences/${sequenceId}/generations`, {
                method: 'post',
                payload: JSON.stringify(body)
            }),
            removeGeneration: (sequenceId, generationId) => makeRequest(`/v1/sequences/${sequenceId}/generations/${generationId}`, { method: 'delete' }),
            listFinetunings: (sequenceId) => makeRequest(`/v1/sequences/${sequenceId}/finetunings`, { method: 'get' }),
        },
        playlists: {
            list: () => makeRequest('/v1/playlists', { method: 'get' }),
            create: (body) => makeRequest('/v1/playlists', {
                method: 'post',
                payload: JSON.stringify(body)
            }),
            getById: (playlistId) => makeRequest(`/v1/playlists/${playlistId}`, { method: 'get' }),
            update: (playlistId, body) => makeRequest(`/v1/playlists/${playlistId}`, {
                method: 'patch',
                payload: JSON.stringify(body)
            }),
            delete: (playlistId) => makeRequest(`/v1/playlists/${playlistId}`, { method: 'delete' }),
            addGenerations: (playlistId, body) => makeRequest(`/v1/playlists/${playlistId}/generations`, {
                method: 'post',
                payload: JSON.stringify(body)
            }),
            removeGeneration: (playlistId, generationId) => makeRequest(`/v1/playlists/${playlistId}/generations/${generationId}`, { method: 'delete' }),
            getShared: (shareToken) => makeRequest(`/v1/playlists/shared/${shareToken}`, { method: 'get' }),
        },
        finetuning: {
            baseModels: () => makeRequest('/v1/finetuning/base-models', { method: 'get' }),
            trigger: (body) => makeRequest('/v1/finetuning', {
                method: 'post',
                payload: JSON.stringify(body)
            }),
            list: () => makeRequest('/v1/finetuning', { method: 'get' }),
            getById: (id) => makeRequest(`/v1/finetuning/${id}`, { method: 'get' }),
            getStatus: (id) => makeRequest(`/v1/finetuning/${id}/status`, { method: 'get' }),
            triggerBatch: (body) => makeRequest('/v1/easy_finetuning', {
                method: 'post',
                payload: JSON.stringify(body)
            }),
        },
        loraModels: {
            list: (params) => makeRequest(`/v1/lora-models${buildQueryString(params || {})}`, { method: 'get' }),
            updateName: (body) => makeRequest('/v1/lora-models', {
                method: 'post',
                payload: JSON.stringify(body)
            }),
            getById: (id) => makeRequest(`/v1/lora-models/${id}`, { method: 'get' }),
            toggleVisibility: (id, body) => makeRequest(`/v1/lora-models/${id}/visibility`, {
                method: 'patch',
                payload: JSON.stringify(body)
            }),
            softDelete: (id) => makeRequest(`/v1/lora-models/${id}`, { method: 'delete' }),
        },
        billing: {
            subscriptions: {
                list: () => makeRequest('/v1/subscriptions', { method: 'get' }),
                getById: (subscriptionId) => makeRequest(`/v1/subscriptions/${subscriptionId}`, { method: 'get' }),
                cancel: (subscriptionId) => makeRequest(`/v1/subscriptions/${subscriptionId}`, { method: 'delete' }),
            },
            wallets: {
                list: () => makeRequest('/v1/wallets', { method: 'get' }),
                getById: (walletId) => makeRequest(`/v1/wallets/${walletId}`, { method: 'get' }),
                addCredits: (walletId, body) => makeRequest(`/v1/wallets/${walletId}/credits`, {
                    method: 'post',
                    payload: JSON.stringify(body)
                }),
                getCheckoutUrl: () => makeRequest('/v1/wallets/recharge/checkout-url', { method: 'get' }),
            }
        },
        admin: {
            users: {
                getUsage: (userId) => makeRequest(`/v1/admin/users/${userId}/usage`, { method: 'get' }),
                setLimits: (body) => makeRequest('/v1/admin/user-limits', {
                    method: 'post',
                    payload: JSON.stringify(body)
                }),
                getLimits: (userId) => makeRequest(`/v1/admin/user-limits/${userId}`, { method: 'get' }),
                changeGenPermission: (body) => makeRequest('/v1/admin/changegenpermission', {
                    method: 'post',
                    payload: JSON.stringify(body)
                }),
                listActivationStatus: () => makeRequest('/v1/admin/users/activation_status', { method: 'get' }),
                changeRole: (body) => makeRequest('/v1/admin/changerole', {
                    method: 'post',
                    payload: JSON.stringify(body)
                }),
                getRole: (id) => makeRequest(`/v1/admin/getuserrole/${id}`, { method: 'get' }),
            },
            generations: {
                list: (params) => makeRequest(`/v1/admin/generations${buildQueryString(params || {})}`, { method: 'get' }),
                create: (body) => makeRequest('/v1/admin/generations', {
                    method: 'post',
                    payload: JSON.stringify(body)
                }),
                getLog: (id) => makeRequest(`/v1/admin/generations/log/${id}`, { method: 'get' }),
            },
            playlists: {
                list: () => makeRequest('/v1/admin/playlists', { method: 'get' }),
                create: (body) => makeRequest('/v1/admin/playlists', {
                    method: 'post',
                    payload: JSON.stringify(body)
                }),
                assignLabel: (body) => makeRequest('/v1/admin/playlists/assignlabel', {
                    method: 'post',
                    payload: JSON.stringify(body)
                }),
                addGenerations: (playlistId, body) => makeRequest(`/v1/admin/playlists/${playlistId}/generations`, {
                    method: 'post',
                    payload: JSON.stringify(body)
                }),
                delete: (playlistId) => makeRequest(`/v1/admin/playlists/${playlistId}`, { method: 'delete' }),
            },
            models: {
                list: (params) => makeRequest(`/v1/admin/models${buildQueryString(params || {})}`, { method: 'get' }),
                enable: (id) => makeRequest(`/v1/admin/models/${id}/enable`, { method: 'post' }),
                disable: (id) => makeRequest(`/v1/admin/models/${id}/disable`, { method: 'post' }),
            },
            loraModels: {
                list: (params) => makeRequest(`/v1/admin/lora-models${buildQueryString(params || {})}`, { method: 'get' }),
                getById: (id) => makeRequest(`/v1/admin/lora-models/${id}`, { method: 'get' }),
            },
            finetuning: {
                listJobs: () => makeRequest('/v1/admin/finetuning/jobs', { method: 'get' }),
                listLatestStatus: () => makeRequest('/v1/admin/finetuning/status/latest', { method: 'get' }),
                getTimeline: (params) => makeRequest(`/v1/admin/finetuning/timeline${buildQueryString(params || {})}`, { method: 'get' }),
                getTree: (params) => makeRequest(`/v1/admin/finetuning/tree${buildQueryString(params || {})}`, { method: 'get' }),
            }
        },
    };

    // Model configuration for Dheyo AI generations
    // Adapted for Google Sheets environment
    const DEFAULT_VIDEO_FIELDS = {
        fps: 'integer',
        height: 'integer',
        negative_prompt: 'string',
        num_frames: 'integer',
        prompt: 'string',
        width: 'integer'
    };
    const DEFAULT_IMAGE_FIELDS = {
        height: 'integer',
        prompt: 'string',
        negative_prompt: 'string',
        width: 'integer'
    };
    const MODEL_CONFIGS = [
        {
            id: 'uuid-wan-t2v-turbo',
            name: 'fal-ai/wan/v2.2-a14b/text-to-video/turbo',
            display_name: 'Wan 2.2 T2V Turbo',
            provider: 'fal-ai',
            output_type: 'video',
            model_type: [{ type: 'text-to-video', is_active: true }],
            description: 'Text to Video Generation Model',
            supported_fields: { ...DEFAULT_VIDEO_FIELDS },
            metadata: {},
            queue_name: 'generation_queue_fal',
            max_concurrent: 1,
            is_active: true,
            supported_resolutions: ['480p', '720p'],
            advanced_options: ['negative_prompt', 'guidance_scale', 'steps']
        },
        {
            id: 'uuid-wan-i2v-turbo',
            name: 'fal-ai/wan/v2.2-a14b/image-to-video/turbo',
            display_name: 'Wan 2.2 I2V Turbo',
            provider: 'fal-ai',
            output_type: 'video',
            model_type: [{ type: 'image-to-video', is_active: true }],
            description: 'Image to Video Generation Model',
            supported_fields: { ...DEFAULT_VIDEO_FIELDS },
            metadata: {},
            queue_name: 'generation_queue_fal',
            max_concurrent: 1,
            is_active: true,
            supported_resolutions: ['480p', '720p'],
            advanced_options: ['negative_prompt', 'guidance_scale', 'steps'],
            media: {
                video: {
                    acceptsMixedMedia: false,
                    images: 1,
                    videos: 0
                }
            }
        },
        {
            id: 'uuid-veo-3.0-fast-preview',
            name: 'veo-3.0-fast-generate-preview',
            display_name: 'Veo 3.0 Fast Preview',
            provider: 'veo',
            output_type: 'video',
            model_type: [
                { type: 'text-to-video', is_active: true },
                { type: 'image-to-video', is_active: true }
            ],
            description: 'Supports both Text-to-Video and Image-to-Video Generation',
            supported_fields: { ...DEFAULT_VIDEO_FIELDS },
            metadata: {},
            queue_name: 'generation_queue_veo',
            max_concurrent: 1,
            is_active: true,
            supported_resolutions: ['480p', '720p'],
            advanced_options: ['negative_prompt'],
            media: {
                video: {
                    acceptsMixedMedia: false,
                    images: 1,
                    videos: 0
                }
            }
        },
        {
            id: '8ca1099b-7839-4998-a54f-cb815dc0e323',
            name: 'gemini-2.5-flash-image-preview',
            display_name: 'Gemini 2.5 Flash Image Preview',
            provider: 'Google',
            output_type: 'image',
            model_type: [
                { type: 'text-to-image', is_active: true },
                { type: 'image-to-image', is_active: true }
            ],
            description: 'Google Gemini Nano Banana image generation model',
            supported_fields: { ...DEFAULT_IMAGE_FIELDS },
            metadata: {},
            queue_name: 'generation_queue_gemini',
            max_concurrent: 1,
            is_active: true,
            supported_resolutions: ['480p', '720p'],
            advanced_options: ['negative_prompt'],
            media: {
                image: {
                    acceptsMixedMedia: true,
                    images: 1,
                    videos: 0
                }
            }
        },
        {
            id: 'gemini-3-pro-image-preview',
            name: 'gemini-3-pro-image-preview',
            display_name: 'Nano Banana Pro (Gemini 3 Pro)',
            provider: 'Google',
            output_type: 'image',
            model_type: [
                { type: 'text-to-image', is_active: true },
                { type: 'image-to-image', is_active: true }
            ],
            description: 'Google Gemini 3 Pro Image generation model with advanced capabilities',
            supported_fields: { ...DEFAULT_IMAGE_FIELDS },
            metadata: {},
            queue_name: 'generation_queue_gemini',
            max_concurrent: 1,
            is_active: true,
            supported_resolutions: ['480p', '720p', '1080p', '4k'],
            advanced_options: ['negative_prompt'],
            media: {
                image: {
                    acceptsMixedMedia: true,
                    images: 14,
                    videos: 0
                }
            }
        },
        // Add more models as needed...
    ];
    // Helper functions
    const getEnabledModels = () => {
        return MODEL_CONFIGS.filter(model => model.is_active && !model.is_disabled);
    };
    const getDefaultModel = () => {
        return getEnabledModels()[0] || MODEL_CONFIGS[0];
    };
    const getModelsByType = (type) => {
        return getEnabledModels().filter(model => model.output_type === type);
    };
    const getDefaultModelByType = (type) => {
        const typeModels = getModelsByType(type);
        const preferredName = type === 'video'
            ? 'veo-3.0-fast-generate-preview'
            : 'gemini-2.5-flash-image-preview';
        return typeModels.find(model => model.name === preferredName) || typeModels[0] || getDefaultModel();
    };
    const buildGenerationRequest = (model, prompt, options = {}) => {
        const request = {
            model_name: model.name,
            prompt,
            ...options
        };
        // Set defaults based on output type
        if (model.output_type === 'video') {
            request.width = request.width || 1280;
            request.height = request.height || 720;
            request.num_frames = request.num_frames || 81;
            request.fps = request.fps || 24;
        }
        else {
            request.width = request.width || 1024;
            request.height = request.height || 1024;
        }
        return request;
    };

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
    function GET_USER_USAGE(userId) {
        if (!userId)
            return "Please provide a user ID";
        try {
            initApi();
            const result = api.users.getUsage(userId);
            if (result && result.plan_usage && result.plan_usage.image_generations) {
                return `Used: ${result.plan_usage.image_generations.count}`;
            }
            return "No usage data found";
        }
        catch (err) {
            return "Error: " + err.message;
        }
    }
    /**
     * Fetches the user's recent generations.
     * @return {string[][]} A table of generations (ID, Prompt, Status, Type).
     * @customfunction
     */
    function GET_MY_GENERATIONS() {
        try {
            initApi();
            const result = api.generations.list({ limit: 10 });
            if (result && result.generations) {
                const headers = ["ID", "Type", "Generation Method", "Prompt", "Status", "Generations", "Uploads"];
                const rows = [];
                result.generations.forEach((g) => {
                    var _a, _b, _c, _d;
                    const genUrls = ((_b = (_a = g.urls) === null || _a === void 0 ? void 0 : _a.generations_url) === null || _b === void 0 ? void 0 : _b.join('\n')) || g.public_url || '';
                    const uploads = ((_d = (_c = g.urls) === null || _c === void 0 ? void 0 : _c.uploads) === null || _d === void 0 ? void 0 : _d.join('\n')) || '';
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
        }
        catch (err) {
            return [["Error", err.message]];
        }
    }
    /**
     * Create a text-to-image generation
     * @param {string} prompt The text prompt
     * @return {string} Generation ID or error message
     * @customfunction
     */
    function CREATE_IMAGE(prompt) {
        if (!prompt)
            return "Please provide a prompt";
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
        }
        catch (err) {
            return "Error: " + err.message;
        }
    }
    /**
     * Create a text-to-video generation
     * @param {string} prompt The text prompt
     * @return {string} Generation ID or error message
     * @customfunction
     */
    function CREATE_VIDEO(prompt) {
        if (!prompt)
            return "Please provide a prompt";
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
        }
        catch (err) {
            return "Error: " + err.message;
        }
    }
    /**
     * Get list of available models
     * @return {string[][]} Table of models
     * @customfunction
     */
    function GET_MODELS() {
        try {
            initApi();
            const result = api.models.list({ is_active: true });
            if (result && result.models) {
                const headers = ["Name", "Provider", "Type", "Description"];
                const rows = result.models.map((m) => {
                    var _a;
                    return [
                        m.display_name || m.name,
                        m.provider || '',
                        ((_a = m.model_type) === null || _a === void 0 ? void 0 : _a.map((t) => t.type).join(', ')) || '',
                        m.description || ''
                    ];
                });
                return [headers, ...rows];
            }
            return [["Error", "No models found"]];
        }
        catch (err) {
            return [["Error", err.message]];
        }
    }
    // --- MENU ACTIONS ---
    function onOpen() {
        SpreadsheetApp.getUi()
            .createMenu('Dwarpaal')
            .addItem('Refresh Data', 'refreshData')
            .addItem('Show Generations', 'showGenerations')
            .addToUi();
    }
    function refreshData() {
        refreshDataAsync().catch(err => console.error(err));
    }
    async function refreshDataAsync() {
        const ui = SpreadsheetApp.getUi();
        try {
            initApi();
            const me = api.auth.me();
            if (me && me.name) {
                ui.alert(`Hello, ${me.name}!`);
            }
            else {
                ui.alert('Could not fetch user profile.');
            }
        }
        catch (e) {
            ui.alert('Error: ' + e.message);
        }
    }
    function showGenerations() {
        showGenerationsAsync().catch(err => console.error(err));
    }
    async function showGenerationsAsync() {
        try {
            initApi();
            const sheet = SpreadsheetApp.getActiveSheet();
            const ui = SpreadsheetApp.getUi();
            const result = ui.alert('Show Generations', 'This will refresh the generations data. Continue?', ui.ButtonSet.YES_NO);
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
            generations.generations.forEach((g) => {
                var _a, _b;
                // Filter out text generations
                if (g.type_ === 'text' || g.generation_type === 'text') {
                    return;
                }
                // Get URLs
                const genUrls = ((_a = g.urls) === null || _a === void 0 ? void 0 : _a.generations_url) || [];
                const uploadUrls = ((_b = g.urls) === null || _b === void 0 ? void 0 : _b.uploads) || [];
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
                }
                else {
                    sheet.getRange(currentRow, 6).setValue('No image');
                }
                // Insert IMAGE formulas for upload image (column 7)
                if (uploadUrl) {
                    sheet.getRange(currentRow, 7).setFormula(`=IMAGE("${uploadUrl}")`);
                }
                else {
                    sheet.getRange(currentRow, 7).setValue('No upload');
                }
                // Set row height for images to be visible (optional - can be removed if user wants full control)
                // sheet.setRowHeight(currentRow, 150); 
                currentRow++;
            });
            ui.alert(`Refreshed ${currentRow - 2} generations!`);
        }
        catch (e) {
            SpreadsheetApp.getUi().alert('Error: ' + e.message);
        }
    }

    exports.CREATE_IMAGE = CREATE_IMAGE;
    exports.CREATE_VIDEO = CREATE_VIDEO;
    exports.GET_MODELS = GET_MODELS;
    exports.GET_MY_GENERATIONS = GET_MY_GENERATIONS;
    exports.GET_USER_USAGE = GET_USER_USAGE;
    exports.onOpen = onOpen;
    exports.refreshData = refreshData;
    exports.showGenerations = showGenerations;

    return exports;

})({});

function onOpen() { return GasEntry.onOpen.apply(this, arguments); }
function refreshData() { return GasEntry.refreshData.apply(this, arguments); }
function showGenerations() { return GasEntry.showGenerations.apply(this, arguments); }
function GET_USER_USAGE() { return GasEntry.GET_USER_USAGE.apply(this, arguments); }
function GET_MY_GENERATIONS() { return GasEntry.GET_MY_GENERATIONS.apply(this, arguments); }
function CREATE_IMAGE() { return GasEntry.CREATE_IMAGE.apply(this, arguments); }
function CREATE_VIDEO() { return GasEntry.CREATE_VIDEO.apply(this, arguments); }
function GET_MODELS() { return GasEntry.GET_MODELS.apply(this, arguments); }
        
