var GasEntry = (function (exports) {
    'use strict';

    // Simple API client for Google Apps Script
    // Uses UrlFetchApp directly - no external dependencies needed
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
            return JSON.parse(responseText);
        }
        else {
            throw new Error(`API Error ${responseCode}: ${responseText}`);
        }
    }
    // API Methods
    const api = {
        auth: {
            me: () => makeRequest('/v1/auth/me', { method: 'get' })
        },
        users: {
            getUsage: (userId) => makeRequest(`/v1/users/${userId}/usage`, { method: 'get' }),
            accountStatus: () => makeRequest('/v1/users/account_status', { method: 'get' })
        },
        generations: {
            list: (params) => {
                const queryParams = params ? '?' + Object.entries(params)
                    .filter(([_, v]) => v !== undefined)
                    .map(([k, v]) => `${k}=${v}`)
                    .join('&') : '';
                return makeRequest(`/v1/generations${queryParams}`, { method: 'get' });
            },
            getById: (id) => makeRequest(`/v1/generations/${id}`, { method: 'get' })
        }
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
     * Fetches the user's recent generations with images displayed directly in cells.
     * @return {string[][]} A table of generations (ID, Type, Generation Method, Prompt, Status, Gen URL, Uploads).
     * @customfunction
     */
    function GET_MY_GENERATIONS() {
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
                            genUrl ? `=IMAGE("${genUrl}")` : '',
                            uploadUrl ? `=IMAGE("${uploadUrl}")` : ''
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
    // --- FEATURE 2: Menu Action (CAN BE ASYNC) ---
    function onOpen() {
        SpreadsheetApp.getUi()
            .createMenu('Dwarpaal')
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

    exports.GET_MY_GENERATIONS = GET_MY_GENERATIONS;
    exports.GET_USER_USAGE = GET_USER_USAGE;
    exports.onOpen = onOpen;
    exports.refreshData = refreshData;

    return exports;

})({});

function onOpen() { return GasEntry.onOpen.apply(this, arguments); }
function refreshData() { return GasEntry.refreshData.apply(this, arguments); }
function GET_USER_USAGE() { return GasEntry.GET_USER_USAGE.apply(this, arguments); }
function GET_MY_GENERATIONS() { return GasEntry.GET_MY_GENERATIONS.apply(this, arguments); }
        
