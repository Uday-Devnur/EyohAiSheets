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

    // --- FEATURE 1: Custom Formula (MUST BE SYNC) ---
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
        }
        catch (err) {
            return "Error: " + err.message;
        }
    }
    /**
     * Fetches the user's recent generations with image URLs.
     * Note: Returns URLs only. Use the menu "Dwarpaal > Show Generations with Images" to display actual images.
     * @return {string[][]} A table of generations (ID, Type, Generation Method, Prompt, Status, Gen URL, Uploads).
     * @customfunction
     */
    function getem() {
        try {
            // Configure API
            configureApi({
                baseURL: 'https://api.dheyo.ai',
                getToken: () => PropertiesService.getScriptProperties().getProperty('API_TOKEN')
            });
            const result = api.generations.list({ limit: 10 });
            if (result && result.generations) {
                const headers = ["ID", "Type", "Generation Method", "Prompt", "Status", "Gen URL", "Uploads"];
                const rows = [];
                result.generations.forEach((g) => {
                    var _a, _b;
                    const generationUrls = ((_a = g.urls) === null || _a === void 0 ? void 0 : _a.generations_url) || [];
                    const uploads = ((_b = g.urls) === null || _b === void 0 ? void 0 : _b.uploads) || [];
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
        }
        catch (err) {
            return [["Error", err.message, "", "", "", "", ""]];
        }
    }
    /**
     * Fetches generations and displays them with images in the active sheet.
     * This is a menu action that writes data directly to cells with IMAGE formulas.
     */
    function showGenerationsWithImages() {
        try {
            const sheet = SpreadsheetApp.getActiveSheet();
            const ui = SpreadsheetApp.getUi();
            // Ask user where to place the data
            const response = ui.alert('Show Generations with Images', 'This will insert your recent generations starting at cell A1. Continue?', ui.ButtonSet.YES_NO);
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
            // Clear existing content and formatting
            sheet.clear();
            sheet.clearFormats();
            // Write headers
            const headers = ["ID", "Type", "Generation Method", "Prompt", "Status", "Gen URL", "Uploads"];
            const headerRange = sheet.getRange(1, 1, 1, headers.length);
            headerRange.setValues([headers]);
            // Style header row with beautiful colors
            headerRange
                .setBackground('#667eea') // Purple-blue gradient
                .setFontColor('#ffffff')
                .setFontWeight('bold')
                .setFontSize(11)
                .setHorizontalAlignment('center')
                .setVerticalAlignment('middle');
            // Add border to header
            headerRange.setBorder(true, true, true, true, true, true, '#4c51bf', SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
            let currentRow = 2;
            const startRow = currentRow;
            result.generations.forEach((g) => {
                var _a, _b;
                const generationUrls = ((_a = g.urls) === null || _a === void 0 ? void 0 : _a.generations_url) || [];
                const uploads = ((_b = g.urls) === null || _b === void 0 ? void 0 : _b.uploads) || [];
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
            const totalRows = currentRow - startRow;
            // Apply styling to all data rows
            if (totalRows > 0) {
                const dataRange = sheet.getRange(startRow, 1, totalRows, headers.length);
                // Add borders to all cells
                dataRange.setBorder(true, true, true, true, true, true, '#e2e8f0', SpreadsheetApp.BorderStyle.SOLID);
                // Style text columns (1-5)
                const textRange = sheet.getRange(startRow, 1, totalRows, 5);
                textRange
                    .setVerticalAlignment('middle')
                    .setFontSize(10);
                // Center align for columns: Type, Generation Method, Status
                sheet.getRange(startRow, 2, totalRows, 1).setHorizontalAlignment('center');
                sheet.getRange(startRow, 3, totalRows, 1).setHorizontalAlignment('center');
                sheet.getRange(startRow, 5, totalRows, 1).setHorizontalAlignment('center');
                // Left align for ID and Prompt
                sheet.getRange(startRow, 1, totalRows, 1).setHorizontalAlignment('left');
                sheet.getRange(startRow, 4, totalRows, 1).setHorizontalAlignment('left');
                // Enable text wrapping for Prompt column
                sheet.getRange(startRow, 4, totalRows, 1).setWrap(true);
                // Center align image columns
                sheet.getRange(startRow, 6, totalRows, 2)
                    .setHorizontalAlignment('center')
                    .setVerticalAlignment('middle');
                // Apply alternating row colors
                for (let row = startRow; row < currentRow; row++) {
                    const rowRange = sheet.getRange(row, 1, 1, headers.length);
                    if ((row - startRow) % 2 === 0) {
                        rowRange.setBackground('#f7fafc'); // Light gray
                    }
                    else {
                        rowRange.setBackground('#ffffff'); // White
                    }
                }
                // Add status color coding
                for (let row = startRow; row < currentRow; row++) {
                    const statusCell = sheet.getRange(row, 5);
                    const status = statusCell.getValue();
                    if (status === 'completed') {
                        statusCell
                            .setBackground('#d4edda')
                            .setFontColor('#155724')
                            .setFontWeight('bold');
                    }
                    else if (status === 'failed') {
                        statusCell
                            .setBackground('#f8d7da')
                            .setFontColor('#721c24')
                            .setFontWeight('bold');
                    }
                    else if (status === 'pending' || status === 'processing') {
                        statusCell
                            .setBackground('#fff3cd')
                            .setFontColor('#856404')
                            .setFontWeight('bold');
                    }
                }
            }
            // Auto-resize columns for better fit
            sheet.autoResizeColumns(1, 3); // ID, Type, Generation Method
            sheet.setColumnWidth(4, 400); // Prompt - wider for readability
            sheet.autoResizeColumn(5); // Status
            // Set image columns to a good width
            sheet.setColumnWidth(6, 220);
            sheet.setColumnWidth(7, 220);
            // Set row heights for better image display
            sheet.setRowHeight(1, 40); // Header row
            if (totalRows > 0) {
                sheet.setRowHeights(startRow, totalRows, 160);
            }
            // Freeze header row
            sheet.setFrozenRows(1);
            ui.alert('Success!', `✨ Loaded ${result.generations.length} generations with beautiful formatting!`, ui.ButtonSet.OK);
        }
        catch (err) {
            SpreadsheetApp.getUi().alert('Error: ' + err.message);
        }
    }
    // --- FEATURE 2: Menu Action (CAN BE ASYNC) ---
    function onOpen() {
        SpreadsheetApp.getUi()
            .createMenu('Dwarpaal')
            .addItem('Show Generations with Images', 'showGenerationsWithImages')
            .addItem('Refresh Data', 'refreshData')
            .addToUi();
    }
    function refreshData() {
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
            }
            else {
                ui.alert('Could not fetch user profile.');
            }
        }
        catch (e) {
            ui.alert('Error: ' + e.message);
        }
    }

    exports.GET_USER_USAGE = GET_USER_USAGE;
    exports.getem = getem;
    exports.onOpen = onOpen;
    exports.refreshData = refreshData;
    exports.showGenerationsWithImages = showGenerationsWithImages;

    return exports;

})({});

function onOpen() { return GasEntry.onOpen.apply(this, arguments); }
function refreshData() { return GasEntry.refreshData.apply(this, arguments); }
function showGenerationsWithImages() { return GasEntry.showGenerationsWithImages.apply(this, arguments); }
function GET_USER_USAGE() { return GasEntry.GET_USER_USAGE.apply(this, arguments); }
function getem() { return GasEntry.getem.apply(this, arguments); }
        
