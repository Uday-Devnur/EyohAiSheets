// Simple API client for Google Apps Script
// Uses UrlFetchApp directly - no external dependencies needed

export interface ApiConfig {
  baseURL: string;
  getToken?: () => string | null;
}

let config: ApiConfig = {
  baseURL: 'https://api.dheyo.ai'
};

export function configureApi(newConfig: ApiConfig) {
  config = newConfig;
}

function makeRequest(endpoint: string, options: GoogleAppsScript.URL_Fetch.URLFetchRequestOptions = {}) {
  const url = `${config.baseURL}${endpoint}`;
  
  const headers: { [key: string]: string } = {
    'Content-Type': 'application/json',
    ...(options.headers as any || {})
  };
  
  if (config.getToken) {
    const token = config.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  
  const params: GoogleAppsScript.URL_Fetch.URLFetchRequestOptions = {
    ...options,
    headers,
    muteHttpExceptions: true
  };
  
  const response = UrlFetchApp.fetch(url, params);
  const responseCode = response.getResponseCode();
  const responseText = response.getContentText();
  
  if (responseCode >= 200 && responseCode < 300) {
    return JSON.parse(responseText);
  } else {
    throw new Error(`API Error ${responseCode}: ${responseText}`);
  }
}

// API Methods
export const api = {
  auth: {
    me: () => makeRequest('/v1/auth/me', { method: 'get' })
  },
  
  users: {
    getUsage: (userId: string) => makeRequest(`/v1/users/${userId}/usage`, { method: 'get' }),
    accountStatus: () => makeRequest('/v1/users/account_status', { method: 'get' })
  },
  
  generations: {
    list: (params?: { limit?: number; offset?: number; status?: string }) => {
      const queryParams = params ? '?' + Object.entries(params)
        .filter(([_, v]) => v !== undefined)
        .map(([k, v]) => `${k}=${v}`)
        .join('&') : '';
      return makeRequest(`/v1/generations${queryParams}`, { method: 'get' });
    },
    getById: (id: string) => makeRequest(`/v1/generations/${id}`, { method: 'get' })
  }
};
