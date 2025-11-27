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

    // Centralized API initialization so it can be reused across modules.
    function initApi() {
        configureApi({
            baseURL: 'https://api.dheyo.ai',
            getToken: () => PropertiesService.getScriptProperties().getProperty('API_TOKEN')
        });
    }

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
    const getModelById = (id) => {
        return MODEL_CONFIGS.find(model => model.id === id);
    };
    const getModelByName = (name) => {
        return MODEL_CONFIGS.find(model => model.name === name);
    };
    const getModelByIdentifier = (identifier) => {
        return getModelById(identifier) || getModelByName(identifier);
    };
    const getOperationType = (model, hasImages = false) => {
        const operationTypes = model.model_type.filter(t => t.is_active).map(t => t.type);
        if (operationTypes.length === 1) {
            return operationTypes[0];
        }
        // Determine based on input
        if (model.output_type === 'video') {
            return hasImages ? 'image-to-video' : 'text-to-video';
        }
        else {
            return hasImages ? 'image-to-image' : 'text-to-image';
        }
    };
    const buildGenerationRequest = (model, prompt, options = {}) => {
        // Determine generation type
        const hasImages = options.upload_ids && options.upload_ids.length > 0;
        const generationType = getOperationType(model, hasImages);
        const request = {
            model: model.name,
            generation_type: generationType,
            prompt,
            title: prompt.substring(0, 100),
            n: 1,
            upload_ids: [],
            keep_aspect_ratio: true,
            ...options
        };
        // Set defaults based on output type
        if (model.output_type === 'video') {
            request.width = request.width || 1280;
            request.height = request.height || 720;
            request.resolution = request.resolution || 720;
            request.aspect_ratio = request.aspect_ratio || '16:9';
            request.num_frames = request.num_frames || 81;
            request.fps = request.fps || 24;
        }
        else {
            request.width = request.width || 1280;
            request.height = request.height || 720;
            request.resolution = request.resolution || 720;
            request.aspect_ratio = request.aspect_ratio || '16:9';
        }
        return request;
    };

    /**
     * Fetches the user's recent generations.
     * @return {string[][]} A table of generations (ID, Prompt, Status, Type).
     * @customfunction
     */
    function EYOH_GET_MY_GENERATIONS() {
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
    function EYOH_GENERATE_CUSTOM(prompt, model, type, optionsJson = "{}") {
        if (!prompt)
            return "Please provide a prompt";
        if (!model)
            return "Please provide a model name";
        if (!type)
            return "Please provide a generation type";
        try {
            initApi();
            let options = {};
            try {
                if (optionsJson)
                    options = JSON.parse(optionsJson);
            }
            catch (e) {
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
                    const generationId = result.generation_id;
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
                    const genUrls = (g && g.urls && Array.isArray(g.urls.generations_url) && g.urls.generations_url.length > 0
                        ? g.urls.generations_url.join('\n')
                        : (g && g.public_url) || '') || '';
                    const uploads = g && g.urls && Array.isArray(g.urls.uploads) && g.urls.uploads.length > 0
                        ? g.urls.uploads.join('\n')
                        : '';
                    let status = (g && g.status) || 'pending';
                    if (status !== 'completed') {
                        // Hint the user how to refresh a single generation later
                        status = `${status} (may still be processing; later you can use =EYOH_GET_GENERATION_BY_ID(ID) with this ID)`;
                    }
                    const row = [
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
                }
                catch (fetchErr) {
                    // If fetching details fails, at least return the created ID with error info
                    return `Created: ${result.generation_id} (but failed to fetch details: ${fetchErr.message})`;
                }
            }
            return "Generation created but no ID returned: " + JSON.stringify(result);
        }
        catch (err) {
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
    function EYOH_CREATE_IMAGE(prompt, modelIdentifier) {
        var _a;
        if (!prompt)
            return "Please provide a prompt";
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
                const supportsTextToImage = (_a = resolved.model_type) === null || _a === void 0 ? void 0 : _a.some((t) => t.type === 'text-to-image' && t.is_active);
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
        }
        catch (err) {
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
    function EYOH_CREATE_VIDEO(prompt, modelIdentifier) {
        var _a;
        if (!prompt)
            return "Please provide a prompt";
        try {
            initApi();
            // Get default video model (Veo 3.0 Fast Preview)
            let model = getDefaultModelByType('video');
            if (modelIdentifier) {
                const resolved = getModelByIdentifier(modelIdentifier);
                if (!resolved) {
                    return `Unknown model: ${modelIdentifier}. Use EYOH_GET_MODELS() to see available models.`;
                }
                const supportsTextToVideo = (_a = resolved.model_type) === null || _a === void 0 ? void 0 : _a.some((t) => t.type === 'text-to-video' && t.is_active);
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
        }
        catch (err) {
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
    function EYOH_GET_GENERATION_BY_ID(generationId) {
        if (!generationId)
            return "Please provide a generation ID";
        try {
            initApi();
            const g = api.generations.getById(generationId);
            if (!g) {
                return "Error: Generation not found";
            }
            // Build URL strings
            const genUrls = (g && g.urls && Array.isArray(g.urls.generations_url) && g.urls.generations_url.length > 0
                ? g.urls.generations_url.join('\n')
                : (g && g.public_url) || '') || '';
            const uploads = g && g.urls && Array.isArray(g.urls.uploads) && g.urls.uploads.length > 0
                ? g.urls.uploads.join('\n')
                : '';
            // Headers: [ID, Prompt, Model, Generations, Uploads]
            const headers = ["ID", "Prompt", "Model", "Generations", "Uploads"];
            const row = [
                g.id || generationId || '',
                g.prompt || '',
                // Prefer explicit model field; fall back to generation_method if model is missing
                g.model || g.model_name || '',
                genUrls,
                uploads
            ];
            return [headers, row];
        }
        catch (err) {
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
    function EYOH_ENHANCE_PROMPT(prompt, mediaType = "image") {
        if (!prompt)
            return "Please provide a prompt";
        try {
            initApi();
            const body = {
                prompt,
                generation_type: "prompt-enhancement",
                model: null,
                upload_ids: [],
                media_type: mediaType || "image",
                trigger_words: null
            };
            // Wrap API call in try-catch to handle network errors gracefully
            let result;
            try {
                result = api.generations.promptEnhancer(body);
            }
            catch (apiErr) {
                // If API call fails, return a user-friendly message
                const errorMsg = (apiErr === null || apiErr === void 0 ? void 0 : apiErr.message) || String(apiErr) || "Unknown error";
                if (errorMsg.includes("timeout") || errorMsg.includes("timed out")) {
                    return "Enhancement is taking longer than expected. Please try again in a moment.";
                }
                if (errorMsg.includes("401") || errorMsg.includes("Unauthorized")) {
                    return "Authentication error. Please check your API token.";
                }
                if (errorMsg.includes("429") || errorMsg.includes("rate limit")) {
                    return "Rate limit exceeded. Please wait a moment and try again.";
                }
                return `Enhancement failed: ${errorMsg}. Please try again.`;
            }
            // Extract enhanced prompt from response
            const enhanced = (result &&
                result.service_response &&
                result.service_response.enhanced_prompt) ||
                (result && typeof result === 'string' ? result : null) ||
                "";
            // Return enhanced prompt or original if enhancement failed
            if (enhanced && enhanced.trim()) {
                return enhanced;
            }
            // If no enhanced prompt but no error, return original with a note
            return prompt;
        }
        catch (err) {
            // Catch any other unexpected errors
            const errorMsg = (err === null || err === void 0 ? void 0 : err.message) || String(err) || "Unknown error";
            return `Error enhancing prompt: ${errorMsg}. Please try again.`;
        }
    }

    /**
     * Get list of available models
     * @return {string[][]} Table of models
     * @customfunction
     */
    function EYOH_GET_MODELS() {
        try {
            initApi();
            const result = api.models.list({ is_active: true });
            if (result && result.models) {
                const headers = ["Name", "Provider", "Type", "Description"];
                const rows = result.models.map((m) => {
                    var _a;
                    return [
                        m.name,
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

    /**
     * Get list of the authenticated user's sequences.
     * Returns a table with columns: [ID, Name, Description, Type, Created At, Updated At]
     *
     * @return {string[][]} Table of sequences or an error row
     * @customfunction
     */
    function EYOH_GET_SEQUENCES() {
        try {
            initApi();
            const response = api.sequences.list();
            const sequences = Array.isArray(response)
                ? response
                : (response && Array.isArray(response.sequences))
                    ? response.sequences
                    : [];
            if (!sequences.length) {
                return [["Error", "No sequences found"]];
            }
            const headers = ["ID", "Name", "Type"];
            const rows = sequences.map((seq) => [
                seq.id || '',
                seq.name || '',
                // seq.description || '',
                seq.type_ || '',
                // seq.created_at || '',
                // seq.updated_at || ''
            ]);
            return [headers, ...rows];
        }
        catch (err) {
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
    function EYOH_GET_SEQUENCE_GENERATIONS(sequenceId) {
        if (!sequenceId)
            return "Please provide a sequence ID";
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
                sequence.id || sequenceId,
                sequence.name || '',
                sequence.type_ || '',
                sequence.created_at || '',
                sequence.updated_at || ''
            ];
            // --- 2. Generations Table Section ---
            const generations = Array.isArray(sequence.generations)
                ? sequence.generations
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
            const collectFromUrlArray = (value) => {
                if (!Array.isArray(value) || !value.length)
                    return [];
                return value.filter((entry) => typeof entry === 'string' && entry.trim()).map((entry) => entry.trim());
            };
            const collectGenerationUrls = (g) => {
                var _a;
                const urls = collectFromUrlArray((_a = g === null || g === void 0 ? void 0 : g.urls) === null || _a === void 0 ? void 0 : _a.generations_url);
                const unique = Array.from(new Set(urls));
                return unique.join('\n');
            };
            const collectUploadUrls = (g) => {
                var _a;
                const urls = collectFromUrlArray((_a = g === null || g === void 0 ? void 0 : g.urls) === null || _a === void 0 ? void 0 : _a.uploads);
                const unique = Array.from(new Set(urls));
                return unique.join('\n');
            };
            const generationRows = generations.map((g) => {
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
        }
        catch (err) {
            return "Error: " + err.message;
        }
    }

    // --- MENU ACTIONS ---
    function onOpen() {
        SpreadsheetApp.getUi()
            .createMenu('EYOH')
            .addItem('Refresh Data', 'refreshData')
            .addItem('Show Generations', 'showGenerations')
            .addItem('Generate Image + Show', 'generateImageAndShow')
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
            const outputRows = [headers]; // Start with headers
            // 5. Process each generation into rows
            generations.generations.forEach((g) => {
                var _a, _b;
                // Filter out text generations
                if (g.type_ === 'text' || g.generation_type === 'text')
                    return;
                const genUrls = ((_a = g.urls) === null || _a === void 0 ? void 0 : _a.generations_url) || [];
                const uploadUrls = ((_b = g.urls) === null || _b === void 0 ? void 0 : _b.uploads) || [];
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
                        i === 0 ? baseId : "", // Col 1
                        i === 0 ? baseType : "", // Col 2
                        i === 0 ? baseMethod : "", // Col 3
                        i === 0 ? basePrompt : "", // Col 4
                        i === 0 ? baseStatus : "", // Col 5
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
                sheet.setColumnWidth(2, 80); // Type
                sheet.setColumnWidth(3, 100); // Method
                sheet.setColumnWidth(4, 250); // Prompt (Wide for readability)
                sheet.setColumnWidth(5, 80); // Status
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
                headerRange.setFontColor("#ffffff"); // White Text
                headerRange.setFontWeight("bold");
                headerRange.setFontSize(11);
                // D. Borders (Grid lines)
                range.setBorder(true, true, true, true, true, true, "#d9d9d9", SpreadsheetApp.BorderStyle.SOLID);
            }
            ui.alert(`Refreshed ${generations.generations.length} generations!`);
        }
        catch (e) {
            SpreadsheetApp.getUi().alert('Error: ' + e.message);
        }
    }
    function generateImageAndShow() {
        generateImageAndShowAsync().catch(err => console.error(err));
    }
    async function generateImageAndShowAsync() {
        initApi();
        const ui = SpreadsheetApp.getUi();
        const promptResp = ui.prompt('Create Image', 'Enter your prompt:', ui.ButtonSet.OK_CANCEL);
        if (promptResp.getSelectedButton() !== ui.Button.OK)
            return;
        const prompt = promptResp.getResponseText().trim();
        if (!prompt) {
            ui.alert('Prompt is required.');
            return;
        }
        // Resolve available text-to-image models
        const imageModels = getModelsByType('image').filter((m) => Array.isArray(m.model_type) && m.model_type.some((t) => t.type === 'text-to-image' && t.is_active));
        if (!imageModels.length) {
            ui.alert('No text-to-image models are currently available. Please check EYOH_GET_MODELS().');
            return;
        }
        const defaultModel = getDefaultModelByType('image');
        const optionsText = imageModels
            .map((m, idx) => `${idx + 1}. ${m.display_name} (${m.name})`)
            .join('\n');
        const modelResp = ui.prompt('Select Image Model', 'Choose a model number from the list below, or leave blank for the default.\n\n' +
            optionsText +
            `\n\nDefault: ${defaultModel.display_name} (${defaultModel.name})`, ui.ButtonSet.OK_CANCEL);
        if (modelResp.getSelectedButton() !== ui.Button.OK)
            return;
        const modelInput = modelResp.getResponseText().trim();
        let selectedModel = defaultModel;
        if (modelInput) {
            const asIndex = parseInt(modelInput, 10);
            if (!isNaN(asIndex) && asIndex >= 1 && asIndex <= imageModels.length) {
                selectedModel = imageModels[asIndex - 1];
            }
            else {
                const byIdentifier = imageModels.find((m) => m.id === modelInput ||
                    m.name === modelInput ||
                    m.display_name === modelInput);
                if (byIdentifier) {
                    selectedModel = byIdentifier;
                }
                else {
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

    exports.EYOH_CREATE_IMAGE = EYOH_CREATE_IMAGE;
    exports.EYOH_CREATE_VIDEO = EYOH_CREATE_VIDEO;
    exports.EYOH_ENHANCE_PROMPT = EYOH_ENHANCE_PROMPT;
    exports.EYOH_GENERATE_CUSTOM = EYOH_GENERATE_CUSTOM;
    exports.EYOH_GET_GENERATION_BY_ID = EYOH_GET_GENERATION_BY_ID;
    exports.EYOH_GET_MODELS = EYOH_GET_MODELS;
    exports.EYOH_GET_MY_GENERATIONS = EYOH_GET_MY_GENERATIONS;
    exports.EYOH_GET_SEQUENCES = EYOH_GET_SEQUENCES;
    exports.EYOH_GET_SEQUENCE_GENERATIONS = EYOH_GET_SEQUENCE_GENERATIONS;
    exports.generateImageAndShow = generateImageAndShow;
    exports.initApi = initApi;
    exports.onOpen = onOpen;
    exports.refreshData = refreshData;
    exports.showGenerations = showGenerations;

    return exports;

})({});

function onOpen() { return GasEntry.onOpen.apply(this, arguments); }
function refreshData() { return GasEntry.refreshData.apply(this, arguments); }
function showGenerations() { return GasEntry.showGenerations.apply(this, arguments); }
function generateImageAndShow() { return GasEntry.generateImageAndShow.apply(this, arguments); }


/**
 * Get list of recent generations
 * @return {string[][]} Table of generations
 * @customfunction
 */
function EYOH_GET_MY_GENERATIONS() { return GasEntry.EYOH_GET_MY_GENERATIONS.apply(this, arguments); }

/**
 * Create a text-to-image generation
 * @param {string} prompt The text prompt
 * @return {string} Generation ID
 * @customfunction
 */
function EYOH_CREATE_IMAGE() { return GasEntry.EYOH_CREATE_IMAGE.apply(this, arguments); }

/**
 * Create a text-to-video generation
 * @param {string} prompt The text prompt
 * @return {string} Generation ID
 * @customfunction
 */
function EYOH_CREATE_VIDEO() { return GasEntry.EYOH_CREATE_VIDEO.apply(this, arguments); }

/**
 * Create a custom generation with full control
 * @param {string} prompt The text prompt
 * @param {string} model The model name
 * @param {string} type The generation type
 * @param {string} optionsJson Optional JSON options
 * @return {string} Generation ID
 * @customfunction
 */
function EYOH_GENERATE_CUSTOM() { return GasEntry.EYOH_GENERATE_CUSTOM.apply(this, arguments); }

/**
 * Get list of available models
 * @return {string[][]} Table of models
 * @customfunction
 */
function EYOH_GET_MODELS() { return GasEntry.EYOH_GET_MODELS.apply(this, arguments); }

/**
 * Get a single generation by ID.
 * @customfunction
 */
function EYOH_GET_GENERATION_BY_ID() { return GasEntry.EYOH_GET_GENERATION_BY_ID.apply(this, arguments); }

/**
 * Get list of sequences
 * @return {string[][]} Table of sequences
 * @customfunction
 */
function EYOH_GET_SEQUENCES() { return GasEntry.EYOH_GET_SEQUENCES.apply(this, arguments); }

/**
 * Get generations for a sequence
 * @param {string} sequenceId Sequence identifier
 * @return {string[][] | string} Table of generations
 * @customfunction
 */
function EYOH_GET_SEQUENCE_GENERATIONS() { return GasEntry.EYOH_GET_SEQUENCE_GENERATIONS.apply(this, arguments); }

/**
 * Enhance a prompt using Dheyo's prompt_enhancer.
 * @param {string} prompt The original prompt to enhance
 * @param {string} [mediaType] Optional media type ("image" or "video"), defaults to "image"
 * @return {string} The enhanced prompt
 * @customfunction
 */
function EYOH_ENHANCE_PROMPT() { return GasEntry.EYOH_ENHANCE_PROMPT.apply(this, arguments); }
        
