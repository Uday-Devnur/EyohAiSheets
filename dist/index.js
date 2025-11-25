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
        
