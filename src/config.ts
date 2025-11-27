import { configureApi } from './api-client';

// Centralized API initialization so it can be reused across modules.
export function initApi() {
    configureApi({
        baseURL: 'https://api.dheyo.ai',
        getToken: () => PropertiesService.getScriptProperties().getProperty('API_TOKEN')
    });
}


