// Auto-generated API client from swagger.yaml
// Simple API client for Google Apps Script - uses UrlFetchApp directly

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
    try {
      return JSON.parse(responseText);
    } catch {
      return responseText;
    }
  } else {
    throw new Error(`API Error ${responseCode}: ${responseText}`);
  }
}

function buildQueryString(params: Record<string, any>): string {
  const filtered = Object.entries(params).filter(([_, v]) => v !== undefined && v !== null);
  return filtered.length > 0 
    ? '?' + filtered.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join('&')
    : '';
}

// API Client organized by resource
export const api = {
  auth: {
    googleLogin: () => makeRequest('/v1/auth/google', { method: 'get' }),
    googleCallback: (body: any) => makeRequest('/v1/auth/google/callback', { 
      method: 'post', 
      payload: JSON.stringify(body) 
    }),
    me: () => makeRequest('/v1/auth/me', { method: 'get' }),
  },
  
  users: {
    accountStatus: () => makeRequest('/v1/users/account_status', { method: 'get' }),
    getUsage: (userId: string) => makeRequest(`/v1/users/${userId}/usage`, { method: 'get' }),
  },
  
  apiKeys: {
    create: (body: { name: string }) => makeRequest('/v1/api-keys', { 
      method: 'post', 
      payload: JSON.stringify(body) 
    }),
    list: () => makeRequest('/v1/api-keys', { method: 'get' }),
    delete: (id: string) => makeRequest(`/v1/api-keys/${id}`, { method: 'delete' }),
  },
  
  labels: {
    getGenerations: (params?: { label_id?: string; page?: number; limit?: number; type?: string; sort?: string }) => 
      makeRequest(`/v1/labels/generations${buildQueryString(params || {})}`, { method: 'get' }),
  },
  
  generations: {
    create: (body: any) => makeRequest('/v1/generations', { 
      method: 'post', 
      payload: JSON.stringify(body) 
    }),
    list: (params?: { status?: string; type?: string; limit?: number; offset?: number; sort_by?: string; search?: string }) => 
      makeRequest(`/v1/generations${buildQueryString(params || {})}`, { method: 'get' }),
    getById: (id: string) => makeRequest(`/v1/generations/${id}`, { method: 'get' }),
    delete: (id: string) => makeRequest(`/v1/generations/${id}`, { method: 'delete' }),
    getPublic: (id: string) => makeRequest(`/v1/generations/${id}/public`, { method: 'get' }),
    like: (id: string) => makeRequest(`/v1/generations/${id}/like`, { method: 'post' }),
    unlike: (id: string) => makeRequest(`/v1/generations/${id}/like`, { method: 'delete' }),
    getLikesCount: (id: string) => makeRequest(`/v1/generations/${id}/likes/count`, { method: 'get' }),
    listLiked: (params?: { limit?: number; offset?: number }) => 
      makeRequest(`/v1/users/me/liked-generations${buildQueryString(params || {})}`, { method: 'get' }),
    editImage: (body: any) => makeRequest('/v1/generations/edit_image', { 
      method: 'post', 
      payload: JSON.stringify(body) 
    }),
    getEditedImages: (generationId: string, sequenceId: string) => 
      makeRequest(`/v1/generations/edit_image/${generationId}/${sequenceId}`, { method: 'get' }),
    promptEnhancer: (body: any) => makeRequest('/v1/generations/prompt_enhancer', { 
      method: 'post', 
      payload: JSON.stringify(body) 
    }),
    captioning: (body: any) => makeRequest('/v1/generations/captioning', { 
      method: 'post', 
      payload: JSON.stringify(body) 
    }),
    createHuman: (body: any) => makeRequest('/v1/generations/human', { 
      method: 'post', 
      payload: JSON.stringify(body) 
    }),
  },
  
  models: {
    list: (params?: { provider?: string; model_type?: string; is_active?: boolean; name?: string; limit?: number; offset?: number }) => 
      makeRequest(`/v1/models${buildQueryString(params || {})}`, { method: 'get' }),
    getById: (id: string) => makeRequest(`/v1/models/${id}`, { method: 'get' }),
  },
  
  files: {
    upload: (formData: any) => makeRequest('/v1/files', { 
      method: 'post', 
      payload: formData,
      contentType: 'multipart/form-data'
    }),
    list: () => makeRequest('/v1/files', { method: 'get' }),
    delete: (fileId: string) => makeRequest(`/v1/files/${fileId}`, { method: 'delete' }),
    checkExists: (fileHash: string) => makeRequest(`/v1/files/hash/${fileHash}`, { method: 'get' }),
  },
  
  datasets: {
    create: (body: any) => makeRequest('/v1/datasets', { 
      method: 'post', 
      payload: JSON.stringify(body) 
    }),
    list: (params?: { limit?: number; offset?: number }) => 
      makeRequest(`/v1/datasets${buildQueryString(params || {})}`, { method: 'get' }),
    getById: (datasetId: string) => makeRequest(`/v1/datasets/${datasetId}`, { method: 'get' }),
    update: (datasetId: string, body: any) => makeRequest(`/v1/datasets/${datasetId}`, { 
      method: 'patch', 
      payload: JSON.stringify(body) 
    }),
    delete: (datasetId: string) => makeRequest(`/v1/datasets/${datasetId}`, { method: 'delete' }),
    
    records: {
      create: (datasetId: string, body: any) => makeRequest(`/v1/datasets/${datasetId}/records`, { 
        method: 'post', 
        payload: JSON.stringify(body) 
      }),
      list: (datasetId: string, params?: { limit?: number; offset?: number }) => 
        makeRequest(`/v1/datasets/${datasetId}/records${buildQueryString(params || {})}`, { method: 'get' }),
      update: (datasetId: string, recordId: string, body: any) => makeRequest(`/v1/datasets/${datasetId}/records/${recordId}`, { 
        method: 'patch', 
        payload: JSON.stringify(body) 
      }),
      delete: (datasetId: string, recordId: string) => 
        makeRequest(`/v1/datasets/${datasetId}/records/${recordId}`, { method: 'delete' }),
    }
  },
  
  sequences: {
    list: () => makeRequest('/v1/sequences', { method: 'get' }),
    create: (body: any) => makeRequest('/v1/sequences', { 
      method: 'post', 
      payload: JSON.stringify(body) 
    }),
    getById: (sequenceId: string) => makeRequest(`/v1/sequences/${sequenceId}`, { method: 'get' }),
    update: (sequenceId: string, body: any) => makeRequest(`/v1/sequences/${sequenceId}`, { 
      method: 'patch', 
      payload: JSON.stringify(body) 
    }),
    delete: (sequenceId: string) => makeRequest(`/v1/sequences/${sequenceId}`, { method: 'delete' }),
    listDatasets: (sequenceId: string, params?: { limit?: number; offset?: number }) => 
      makeRequest(`/v1/sequences/${sequenceId}/datasets${buildQueryString(params || {})}`, { method: 'get' }),
    addGenerations: (sequenceId: string, body: any) => makeRequest(`/v1/sequences/${sequenceId}/generations`, { 
      method: 'post', 
      payload: JSON.stringify(body) 
    }),
    removeGeneration: (sequenceId: string, generationId: string) => 
      makeRequest(`/v1/sequences/${sequenceId}/generations/${generationId}`, { method: 'delete' }),
    listFinetunings: (sequenceId: string) => 
      makeRequest(`/v1/sequences/${sequenceId}/finetunings`, { method: 'get' }),
  },
  
  playlists: {
    list: () => makeRequest('/v1/playlists', { method: 'get' }),
    create: (body: any) => makeRequest('/v1/playlists', { 
      method: 'post', 
      payload: JSON.stringify(body) 
    }),
    getById: (playlistId: string) => makeRequest(`/v1/playlists/${playlistId}`, { method: 'get' }),
    update: (playlistId: string, body: any) => makeRequest(`/v1/playlists/${playlistId}`, { 
      method: 'patch', 
      payload: JSON.stringify(body) 
    }),
    delete: (playlistId: string) => makeRequest(`/v1/playlists/${playlistId}`, { method: 'delete' }),
    addGenerations: (playlistId: string, body: any) => makeRequest(`/v1/playlists/${playlistId}/generations`, { 
      method: 'post', 
      payload: JSON.stringify(body) 
    }),
    removeGeneration: (playlistId: string, generationId: string) => 
      makeRequest(`/v1/playlists/${playlistId}/generations/${generationId}`, { method: 'delete' }),
    getShared: (shareToken: string) => 
      makeRequest(`/v1/playlists/shared/${shareToken}`, { method: 'get' }),
  },
  
  finetuning: {
    baseModels: () => makeRequest('/v1/finetuning/base-models', { method: 'get' }),
    trigger: (body: any) => makeRequest('/v1/finetuning', { 
      method: 'post', 
      payload: JSON.stringify(body) 
    }),
    list: () => makeRequest('/v1/finetuning', { method: 'get' }),
    getById: (id: string) => makeRequest(`/v1/finetuning/${id}`, { method: 'get' }),
    getStatus: (id: string) => makeRequest(`/v1/finetuning/${id}/status`, { method: 'get' }),
    triggerBatch: (body: any) => makeRequest('/v1/easy_finetuning', { 
      method: 'post', 
      payload: JSON.stringify(body) 
    }),
  },
  
  loraModels: {
    list: (params?: { limit?: number; offset?: number; is_visible?: boolean }) => 
      makeRequest(`/v1/lora-models${buildQueryString(params || {})}`, { method: 'get' }),
    updateName: (body: { lora_id: string; name: string }) => makeRequest('/v1/lora-models', { 
      method: 'post', 
      payload: JSON.stringify(body) 
    }),
    getById: (id: string) => makeRequest(`/v1/lora-models/${id}`, { method: 'get' }),
    toggleVisibility: (id: string, body: { is_visible: boolean }) => 
      makeRequest(`/v1/lora-models/${id}/visibility`, { 
        method: 'patch', 
        payload: JSON.stringify(body) 
      }),
    softDelete: (id: string) => makeRequest(`/v1/lora-models/${id}`, { method: 'delete' }),
  },
  
  billing: {
    subscriptions: {
      list: () => makeRequest('/v1/subscriptions', { method: 'get' }),
      getById: (subscriptionId: string) => makeRequest(`/v1/subscriptions/${subscriptionId}`, { method: 'get' }),
      cancel: (subscriptionId: string) => makeRequest(`/v1/subscriptions/${subscriptionId}`, { method: 'delete' }),
    },
    wallets: {
      list: () => makeRequest('/v1/wallets', { method: 'get' }),
      getById: (walletId: string) => makeRequest(`/v1/wallets/${walletId}`, { method: 'get' }),
      addCredits: (walletId: string, body: { amount: number }) => 
        makeRequest(`/v1/wallets/${walletId}/credits`, { 
          method: 'post', 
          payload: JSON.stringify(body) 
        }),
      getCheckoutUrl: () => makeRequest('/v1/wallets/recharge/checkout-url', { method: 'get' }),
    }
  },
  
  admin: {
    users: {
      getUsage: (userId: string) => makeRequest(`/v1/admin/users/${userId}/usage`, { method: 'get' }),
      setLimits: (body: any) => makeRequest('/v1/admin/user-limits', { 
        method: 'post', 
        payload: JSON.stringify(body) 
      }),
      getLimits: (userId: string) => makeRequest(`/v1/admin/user-limits/${userId}`, { method: 'get' }),
      changeGenPermission: (body: any) => makeRequest('/v1/admin/changegenpermission', { 
        method: 'post', 
        payload: JSON.stringify(body) 
      }),
      listActivationStatus: () => makeRequest('/v1/admin/users/activation_status', { method: 'get' }),
      changeRole: (body: { user_id: string; role: string }) => makeRequest('/v1/admin/changerole', { 
        method: 'post', 
        payload: JSON.stringify(body) 
      }),
      getRole: (id: string) => makeRequest(`/v1/admin/getuserrole/${id}`, { method: 'get' }),
    },
    generations: {
      list: (params?: any) => makeRequest(`/v1/admin/generations${buildQueryString(params || {})}`, { method: 'get' }),
      create: (body: any) => makeRequest('/v1/admin/generations', { 
        method: 'post', 
        payload: JSON.stringify(body) 
      }),
      getLog: (id: string) => makeRequest(`/v1/admin/generations/log/${id}`, { method: 'get' }),
    },
    playlists: {
      list: () => makeRequest('/v1/admin/playlists', { method: 'get' }),
      create: (body: any) => makeRequest('/v1/admin/playlists', { 
        method: 'post', 
        payload: JSON.stringify(body) 
      }),
      assignLabel: (body: any) => makeRequest('/v1/admin/playlists/assignlabel', { 
        method: 'post', 
        payload: JSON.stringify(body) 
      }),
      addGenerations: (playlistId: string, body: any) => 
        makeRequest(`/v1/admin/playlists/${playlistId}/generations`, { 
          method: 'post', 
          payload: JSON.stringify(body) 
        }),
      delete: (playlistId: string) => makeRequest(`/v1/admin/playlists/${playlistId}`, { method: 'delete' }),
    },
    models: {
      list: (params?: any) => makeRequest(`/v1/admin/models${buildQueryString(params || {})}`, { method: 'get' }),
      enable: (id: string) => makeRequest(`/v1/admin/models/${id}/enable`, { method: 'post' }),
      disable: (id: string) => makeRequest(`/v1/admin/models/${id}/disable`, { method: 'post' }),
    },
    loraModels: {
      list: (params?: any) => makeRequest(`/v1/admin/lora-models${buildQueryString(params || {})}`, { method: 'get' }),
      getById: (id: string) => makeRequest(`/v1/admin/lora-models/${id}`, { method: 'get' }),
    },
    finetuning: {
      listJobs: () => makeRequest('/v1/admin/finetuning/jobs', { method: 'get' }),
      listLatestStatus: () => makeRequest('/v1/admin/finetuning/status/latest', { method: 'get' }),
      getTimeline: (params?: { finetuning_id?: string }) => 
        makeRequest(`/v1/admin/finetuning/timeline${buildQueryString(params || {})}`, { method: 'get' }),
      getTree: (params?: { finetuning_id?: string }) => 
        makeRequest(`/v1/admin/finetuning/tree${buildQueryString(params || {})}`, { method: 'get' }),
    }
  },
};
