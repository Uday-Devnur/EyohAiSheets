import * as Oazapfts from '@oazapfts/runtime';
import * as generatedApi from './generated';
export * from './generated';
export interface ApiClientConfig {
    baseURL: string;
    getToken?: () => string | null;
    fetch?: any;
}
export declare function createApiClient(config: ApiClientConfig): {
    defaults: {
        ok: typeof Oazapfts.ok;
        fetchText: (url: string, req?: {
            baseUrl?: string;
            fetch?: typeof fetch;
            formDataConstructor?: new () => FormData;
            headers?: HeadersInit | Oazapfts.CustomHeaders;
        } & Omit<RequestInit, "body" | "headers"> & {
            body?: string | FormData | Blob;
        }) => Promise<{
            status: number;
            headers: Headers;
            contentType: string | null;
            data: string | undefined;
        }>;
        fetchJson: <T extends Oazapfts.ApiResponse>(url: string, req?: {
            baseUrl?: string;
            fetch?: typeof fetch;
            formDataConstructor?: new () => FormData;
            headers?: HeadersInit | Oazapfts.CustomHeaders;
        } & Omit<RequestInit, "body" | "headers"> & {
            body?: string | FormData | Blob;
        }) => Promise<Oazapfts.WithHeaders<T>>;
        fetchBlob: <T_1 extends Oazapfts.ApiResponse>(url: string, req?: {
            baseUrl?: string;
            fetch?: typeof fetch;
            formDataConstructor?: new () => FormData;
            headers?: HeadersInit | Oazapfts.CustomHeaders;
        } & Omit<RequestInit, "body" | "headers"> & {
            body?: string | FormData | Blob;
        }) => Promise<Oazapfts.WithHeaders<T_1>>;
        mergeHeaders: (base: HeadersInit | Oazapfts.CustomHeaders | undefined, overwrite?: HeadersInit | Oazapfts.CustomHeaders) => Headers;
        json({ body, headers, ...req }: {
            baseUrl?: string;
            fetch?: typeof fetch;
            formDataConstructor?: new () => FormData;
            headers?: HeadersInit | Oazapfts.CustomHeaders;
        } & Omit<RequestInit, "body" | "headers"> & {
            body?: any;
        }): {
            headers: Headers;
            body?: string | undefined;
            baseUrl?: string | undefined;
            fetch?: typeof fetch | undefined;
            formDataConstructor?: (new () => FormData) | undefined;
            cache?: RequestCache | undefined;
            credentials?: RequestCredentials | undefined;
            integrity?: string | undefined;
            keepalive?: boolean | undefined;
            method?: string | undefined;
            mode?: RequestMode | undefined;
            priority?: RequestPriority | undefined;
            redirect?: RequestRedirect | undefined;
            referrer?: string | undefined;
            referrerPolicy?: ReferrerPolicy | undefined;
            signal?: AbortSignal | null | undefined;
            window?: null | undefined;
        };
        form({ body, headers, ...req }: {
            baseUrl?: string;
            fetch?: typeof fetch;
            formDataConstructor?: new () => FormData;
            headers?: HeadersInit | Oazapfts.CustomHeaders;
        } & Omit<RequestInit, "body" | "headers"> & {
            body?: Record<string, any>;
        }): {
            headers: Headers;
            body?: string | undefined;
            baseUrl?: string | undefined;
            fetch?: typeof fetch | undefined;
            formDataConstructor?: (new () => FormData) | undefined;
            cache?: RequestCache | undefined;
            credentials?: RequestCredentials | undefined;
            integrity?: string | undefined;
            keepalive?: boolean | undefined;
            method?: string | undefined;
            mode?: RequestMode | undefined;
            priority?: RequestPriority | undefined;
            redirect?: RequestRedirect | undefined;
            referrer?: string | undefined;
            referrerPolicy?: ReferrerPolicy | undefined;
            signal?: AbortSignal | null | undefined;
            window?: null | undefined;
        };
        multipart({ body, headers, ...req }: {
            baseUrl?: string;
            fetch?: typeof fetch;
            formDataConstructor?: new () => FormData;
            headers?: HeadersInit | Oazapfts.CustomHeaders;
        } & Omit<RequestInit, "body" | "headers"> & {
            body?: Record<string, unknown>;
        }): {
            body: undefined;
            headers: Headers;
            baseUrl?: string | undefined;
            fetch?: typeof fetch | undefined;
            formDataConstructor?: (new () => FormData) | undefined;
            cache?: RequestCache | undefined;
            credentials?: RequestCredentials | undefined;
            integrity?: string | undefined;
            keepalive?: boolean | undefined;
            method?: string | undefined;
            mode?: RequestMode | undefined;
            priority?: RequestPriority | undefined;
            redirect?: RequestRedirect | undefined;
            referrer?: string | undefined;
            referrerPolicy?: ReferrerPolicy | undefined;
            signal?: AbortSignal | null | undefined;
            window?: null | undefined;
        } | {
            body: FormData;
            headers: Headers;
            baseUrl?: string | undefined;
            fetch?: typeof fetch | undefined;
            formDataConstructor?: (new () => FormData) | undefined;
            cache?: RequestCache | undefined;
            credentials?: RequestCredentials | undefined;
            integrity?: string | undefined;
            keepalive?: boolean | undefined;
            method?: string | undefined;
            mode?: RequestMode | undefined;
            priority?: RequestPriority | undefined;
            redirect?: RequestRedirect | undefined;
            referrer?: string | undefined;
            referrerPolicy?: ReferrerPolicy | undefined;
            signal?: AbortSignal | null | undefined;
            window?: null | undefined;
        };
    };
    auth: {
        googleLogin: (opts?: Oazapfts.RequestOpts | undefined) => Promise<never>;
        googleCallback: (body: {
            code: string;
        }, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.AuthResponse>;
        me: (opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.User>;
    };
    users: {
        accountStatus: (opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.AccountStatus>;
        getUsage: (userId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.UserUsageResponse>;
        me: {
            likes: {
                list: (args_0?: {
                    limit?: number;
                    offset?: number;
                } | undefined, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.GenerationResponse[]>;
            };
        };
    };
    admin: {
        getUserUsage: (userId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.UserUsageResponse>;
        setUserLimits: (userLimitsRequest: generatedApi.UserLimitsRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.SetUserLimitsResponse>;
        getUserLimits: (userId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.UserLimitsResponse>;
        getAllUsers: (opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.User[]>;
        changeGenerationPermission: (changeUserGenerationPermission: generatedApi.ChangeUserGenerationPermission, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            message?: string;
        }>;
        changeActivationStatus: (changeUserActivation: generatedApi.ChangeUserActivation, opts?: Oazapfts.RequestOpts | undefined) => Promise<string>;
        deleteUserById: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<never>;
        changeUserRole: (changeAdminRole: generatedApi.ChangeAdminRole, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.User>;
        getUserRoleById: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<string>;
        finetuningQueues: {
            getQueueMetrics: (args_0?: {
                window?: "1h" | "24h" | "7d" | "all";
            } | undefined, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
                queue_length?: number;
                status_queue_length?: number;
                oldest_pending_created_at?: string | null;
                newest_pending_created_at?: string | null;
            }>;
            peekQueue: (args_0?: {
                limit?: number;
            } | undefined, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
                pending?: {
                    finetuning_id?: string;
                    created_at?: string;
                    steps?: number | null;
                    datasets_count?: number;
                    records_count?: number;
                    triggers?: string[][];
                }[];
            }>;
        };
        finetuning: {
            listJobs: (args_0?: {
                mode?: "finetuning" | "finetuning_status";
                status?: string;
                userId?: string;
                sequenceId?: string;
                window?: "1h" | "24h" | "7d" | "all";
                limit?: number;
                offset?: number;
            } | undefined, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
                jobs?: generatedApi.AdminFinetuningJob[];
                total?: number;
                limit?: number;
                offset?: number;
            }>;
        };
        finetuningStatus: {
            listLatest: (args_0?: {
                status?: string;
                userId?: string;
                sequenceId?: string;
                window?: "1h" | "24h" | "7d" | "all";
                limit?: number;
                offset?: number;
            } | undefined, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
                statuses?: generatedApi.AdminLatestFinetuningStatus[];
                total?: number;
                limit?: number;
                offset?: number;
            }>;
        };
        getTimeline: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            statuses?: generatedApi.FinetuningStatus[];
        }>;
        getTree: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.FinetuningTree>;
        listGenerations: (args_0?: {
            limit?: number;
            offset?: number;
            sortBy?: "newest" | "oldest" | "views" | "likes";
            status?: string;
            $type?: string;
            loraId?: string;
            search?: string;
        } | undefined, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.GenerationsListResponse>;
        generations: {
            create: (generationV2Request: generatedApi.GenerationV2Request, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.GenerationV2Response>;
        };
        playlists: {
            assignLabel: (newPlaylistExplore: generatedApi.NewPlaylistExplore, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.NewPlaylistExplore>;
            list: (opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.Playlist[]>;
            create: (createPlaylistRequest: generatedApi.CreatePlaylistRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.Playlist>;
            addGenerations: (playlistId: string, addGenerationsRequest: generatedApi.AddGenerationsRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
                message?: string;
            }>;
            deleteById: (playlistId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<never>;
        };
        getGenerationLogs: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            logs?: {
                [key: string]: any;
            }[];
        }>;
        getPlaylist: (playlistId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<never>;
        updatePlaylist: (playlistId: string, updatePlaylistRequest: generatedApi.UpdatePlaylistRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<never>;
        models: {
            list: (args_0?: {
                provider?: string;
                modelType?: string;
                isActive?: boolean;
                name?: string;
                limit?: number;
                offset?: number;
            } | undefined, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.ModelListResponse>;
            enable: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.PlaylistWithGenerations>;
            disable: (id: string, updatePlaylistRequest: generatedApi.UpdatePlaylistRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.Playlist>;
        };
        loraModels: {
            list: (args_0?: {
                isPublic?: boolean;
                baseModelId?: string;
                userId?: string;
                search?: string;
                limit?: number;
                offset?: number;
            } | undefined, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
                lora_models?: (generatedApi.LoraModelResponse & {
                    user_name?: string | null;
                })[];
                total?: number;
            }>;
            getById: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.LoraModelResponse & {
                user_name?: string | null;
            }>;
        };
    };
    apiKeys: {
        create: (createApiKeyRequest: generatedApi.CreateApiKeyRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.ApiKey>;
        list: (opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.ApiKey[]>;
        deleteById: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<never>;
    };
    labels: {
        generations: (labelId: string, args_1?: {
            page?: number;
            limit?: number;
            $type?: string;
            sort?: "newest" | "popular" | "trending";
        } | undefined, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            data?: generatedApi.ExploreGeneration[];
            pagination?: {
                page?: number;
                limit?: number;
                has_more?: boolean;
            };
            filters?: {
                "type"?: string | null;
                sort?: string;
            };
        }>;
        list: (opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.Label[]>;
    };
    generations: {
        likes: {
            like: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
                message?: string;
                generation_id?: string;
            }>;
            unlike: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
                message?: string;
                generation_id?: string;
            }>;
            count: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
                generation_id?: string;
                like_count?: number;
            }>;
        };
        create: (generationV2Request: generatedApi.GenerationV2Request, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.GenerationV2Response>;
        list: (args_0?: {
            status?: "pending" | "processing" | "completed" | "failed";
            $type?: string;
            limit?: number;
            offset?: number;
            sortBy?: "newest" | "oldest" | "views" | "likes";
            search?: string;
        } | undefined, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.GenerationsListResponse>;
        getById: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.GenerationResponse>;
        deleteById: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            message?: string;
            generation_id?: string;
        }>;
        getPublicById: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.GenerationResponse>;
        editImage: (body: {
            generation_type: "image-edited";
            upload_ids: string[];
            original_generation_id: string;
            sequence_id: string;
        }, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            id?: string;
            status?: string;
        }>;
        getEditedImageByGenSeq: (generationId: string, sequenceId: string, authorization: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.EditedImageResponse[]>;
        createPromptEnhancement: (generationV2Request: generatedApi.GenerationV2Request, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.GenerationV2Response>;
        createCaptioning: (generationV2Request: generatedApi.GenerationV2Request, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.GenerationV2Response>;
        createHumanGeneration: (generationV2Request: generatedApi.GenerationV2Request, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.GenerationV2Response>;
    };
    models: {
        list: (args_0?: {
            provider?: string;
            modelType?: string;
            isActive?: boolean;
            name?: string;
            limit?: number;
            offset?: number;
        } | undefined, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            models?: generatedApi.ModelResponse[];
            total?: number;
        }>;
        getById: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.ModelResponse>;
    };
    finetuning: {
        baseModels: (opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.ModelListResponse>;
        trigger: (triggerFinetuningRequest: generatedApi.TriggerFinetuningRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.TriggerFinetuningResponse>;
        list: (opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.FinetuningsListResponse>;
        get: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.FinetuningDetailedResponse>;
        getStatuses: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            statuses?: generatedApi.FinetuningStatus[];
        }>;
        listBySequence: (sequenceId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            finetunings?: generatedApi.FinetuningDetailedResponse[];
            total?: number;
        }>;
        trigger_batch: (finetuningRequestV2: generatedApi.FinetuningRequestV2, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            finetuning_id?: string;
        }>;
    };
    files: {
        upload: (body: {
            file?: Blob[];
        }, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.UploadResponse>;
        list: (opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.FileListResponse>;
        deleteById: (fileId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<never>;
        checkExists: (fileHash: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            exists?: boolean;
            message?: string;
        }>;
        proxyMedia: (s3Path: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<Blob>;
    };
    datasets: {
        create: (createDatasetMasterRequest: generatedApi.CreateDatasetMasterRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.DatasetMasterResponse>;
        list: (args_0?: {
            limit?: number;
            offset?: number;
        } | undefined, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.DatasetsMasterListResponse>;
        getById: (datasetId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.DatasetMasterResponse>;
        update: (datasetId: string, updateDatasetMasterRequest: generatedApi.UpdateDatasetMasterRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.DatasetMasterResponse>;
        delete: (datasetId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            message?: string;
            dataset?: generatedApi.DatasetMasterResponse;
        }>;
        listBySequence: (sequenceId: string, args_1?: {
            limit?: number;
            offset?: number;
        } | undefined, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.DatasetsMasterListResponse>;
    };
    dataset_records: {
        create: (datasetId: string, createDatasetRecordRequest: generatedApi.CreateDatasetRecordRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.DatasetResponse>;
        list: (datasetId: string, args_1?: {
            limit?: number;
            offset?: number;
        } | undefined, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            datasets?: generatedApi.DatasetResponse[];
            total?: number;
        }>;
        update: (datasetId: string, recordId: string, updateDatasetRecordRequest: generatedApi.UpdateDatasetRecordRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.DatasetResponse>;
        delete: (datasetId: string, recordId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            message?: string;
            record?: generatedApi.DatasetResponse;
        }>;
    };
    sequences: {
        list: (opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.Sequence[]>;
        create: (createSequenceRequest: generatedApi.CreateSequenceRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.Sequence>;
        getById: (sequenceId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.SequenceWithGenerations>;
        update: (sequenceId: string, updateSequenceRequest: generatedApi.UpdateSequenceRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.Sequence>;
        deleteById: (sequenceId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            message?: string;
            sequence_id?: string;
        }>;
        addGenerations: (sequenceId: string, addGenerationsRequest: generatedApi.AddGenerationsRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            message?: string;
            sequence_id?: string;
            generation_ids?: string[];
        }>;
        removeGeneration: (sequenceId: string, generationId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            message?: string;
            sequence_id?: string;
            generation_id?: string;
        }>;
    };
    playlists: {
        list: (opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.Playlist[]>;
        create: (createPlaylistRequest: generatedApi.CreatePlaylistRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.Playlist>;
        getById: (playlistId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.PlaylistWithGenerations>;
        update: (playlistId: string, updatePlaylistRequest: generatedApi.UpdatePlaylistRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.Playlist>;
        deleteById: (playlistId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<never>;
        addGenerations: (playlistId: string, addGenerationsToPlaylistRequest: generatedApi.AddGenerationsToPlaylistRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            message?: string;
        }>;
        removeGeneration: (playlistId: string, generationId: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            message?: string;
        }>;
        getShared: (shareToken: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.PlaylistWithGenerations>;
    };
    lora_models: {
        list: (args_0?: {
            isPublic?: boolean;
            baseModelId?: string;
            limit?: number;
            offset?: number;
        } | undefined, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.LoraModelsListResponseSequence>;
        updateModelName: (updateLoraModelRequest: generatedApi.UpdateLoraModelRequest, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.UpdateLoraModelResponse>;
        get: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<generatedApi.LoraModelResponse>;
        toggle_visibility: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            message?: string;
            lora_model_id?: string;
            is_public?: boolean;
        }>;
        soft_delete: (id: string, opts?: Oazapfts.RequestOpts | undefined) => Promise<{
            message?: string;
            lora_model_id?: string;
            is_deleted?: boolean;
            updated_at?: string;
        }>;
    };
};
export type HeyoClient = ReturnType<typeof createApiClient>;
export declare let apiClient: HeyoClient;
export declare function configureHeyoClient(config: ApiClientConfig): void;
