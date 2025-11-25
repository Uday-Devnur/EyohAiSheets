/**
 * Dwarpaal API
 * 1.0.0
 * DO NOT MODIFY - This file has been generated using oazapfts.
 * See https://www.npmjs.com/package/oazapfts
 */
import * as Oazapfts from "@oazapfts/runtime";
export declare const defaults: Oazapfts.Defaults<Oazapfts.CustomHeaders>;
export declare const servers: {
    productionServer: string;
    localDevelopmentServer: string;
};
export type User = {
    id?: string;
    email?: string;
    name?: string;
    picture?: string;
    created_at?: string;
    updated_at?: string;
    account_activated?: boolean;
};
export type AuthResponse = {
    access_token?: string;
    token_type?: "Bearer";
    expires_in?: number;
    user?: User;
};
export type AccountStatus = {
    account_activated?: boolean;
};
export type UsageStats = {
    /** Current usage count */
    count: number;
    /** Maximum allowed usage */
    limit: number;
};
export type PlanUsage = {
    image_generations: UsageStats;
    video_generations: UsageStats;
    lora_generations: UsageStats;
    text_generations: UsageStats;
    finetuning_jobs: UsageStats;
};
export type UserUsageResponse = {
    plan_usage: PlanUsage;
};
export type UserLimitsRequest = {
    user_id: string;
    image_generation_limit?: number | null;
    video_generation_limit?: number | null;
    lora_generation_limit?: number | null;
    text_generation_limit?: number | null;
    finetuning_job_limit?: number | null;
};
export type SetUserLimitsResponse = {
    message?: string;
};
export type UserLimitRecord = {
    id?: string;
    user_id?: string;
    image_generation_limit?: number;
    video_generation_limit?: number;
    lora_generation_limit?: number;
    text_generation_limit?: number;
    finetuning_job_limit?: number;
    created_at?: string;
    updated_at?: string;
    is_deleted?: boolean;
};
export type UserLimitsResponse = {
    user_id?: string;
    /** Limit history for the user (most recent record first) */
    records?: UserLimitRecord[];
};
export type CreateApiKeyRequest = {
    name: string;
    expires_at?: string;
};
export type ApiKey = {
    id?: string;
    user_id?: string;
    name?: string;
    key?: string;
    created_at?: string;
    expires_at?: string;
};
export type ExploreGeneration = {
    /** The ID of the generation */
    id?: string;
    /** The type of generation */
    "type"?: "image" | "video";
    /** The title of the generation */
    title?: string | null;
    /** The prompt used to generate the content */
    prompt?: string;
    /** The public URL to access the generation */
    public_url?: string | null;
    /** Duration in seconds (for videos) */
    duration?: number | null;
    /** The name of the creator */
    creator?: string;
    /** Number of views */
    views?: number;
    /** Number of likes */
    likes?: number;
    /** When the generation was created */
    created_at?: string;
};
export type GenerationResponse = {
    /** The generation ID */
    id?: string;
    /** The type of generation */
    type_?: "t2v480p" | "t2v720p" | "i2v480pwan" | "i2v720pwan" | "i2v480pveo" | "i2v720pveo" | "t2i" | "i2i";
    /** The detailed generation method */
    generation_method?: ("t2v480p" | "t2v720p" | "i2v480pwan" | "i2v720pwan" | "i2v480pveo" | "i2v720pveo" | "t2i" | "i2i") | null;
    /** The prompt used for generation */
    prompt?: string;
    /** The negative prompt used for generation */
    negative_prompt?: string | null;
    /** The title of the generation */
    title?: string | null;
    /** The model used for generation */
    model?: string | null;
    /** The resolution setting */
    resolution?: number | null;
    /** The height in pixels */
    height?: number | null;
    /** The width in pixels */
    width?: number | null;
    /** The number of denoising steps */
    num_steps?: number | null;
    /** The guidance scale used */
    guidance_scale?: number | null;
    /** The frames per second (for videos) */
    fps?: number | null;
    /** The duration in seconds (for videos) */
    duration?: number | null;
    /** The current status of the generation */
    status?: "pending" | "processing" | "completed" | "failed";
    /** Response payload of the latest status from generations_status (e.g., progress { steps, total_steps }) */
    status_response?: object | null;
    /** When the generation was created */
    created_at?: string;
    /** When the generation was last updated */
    updated_at?: string;
    /** Error message if the generation failed */
    error_message?: string | null;
    /** Public URL for accessing the generation */
    public_url?: string | null;
    /** Number of views */
    views?: number;
    /** Number of likes */
    likes?: number;
    /** Name of the creator */
    creator_name?: string | null;
    /** Array of file URLs (legacy field) */
    file_urls?: string[] | null;
    /** Structured URLs object containing generation outputs and uploads */
    urls?: {
        /** Array of generation output URLs (videos/images) */
        generations_url?: string[];
        /** Array of upload URLs (input files used for generation) */
        uploads?: string[];
    } | null;
};
export type GenerationV2Request = {
    /** The prompt describing what to generate */
    prompt: string;
    /** Negative prompt to avoid certain elements */
    negative_prompt?: string | null;
    /** The type of generation */
    generation_type: "t2v480p" | "t2v720p" | "i2v480pwan" | "i2v720pwan" | "i2v480pveo" | "i2v720pveo" | "t2i" | "i2i" | "text-to-video" | "image-to-video" | "text-to-image" | "image-to-image" | "character-edit" | "lipsync" | "image-enhancement" | "face-swap" | "prompt-enhancement" | "captioning" | "human_generation" | "initializer_concept" | "trigger_class";
    /** Media type for the input used by certain generation types.
    
    - Used by: `prompt-enhancement`, `captioning`
    - When omitted, defaults to `image` for these types
     */
    media_type?: ("image" | "video") | null;
    /** Optional title for the generation */
    title?: string | null;
    /** Model to use for generation. Supported models:
    
    - `fal-ai/wan/v2.2-a14b/image-to-video/turbo`: Image-to-video generation only
    - `fal-ai/wan/v2.2-a14b/text-to-video/turbo`: Text-to-video generation only
    - `fal-ai/flux-pro/kontext/max/text-to-image`: Text-to-image generation only
    - `fal-ai/flux-pro/kontext`: Image-to-image generation only
    - `fal-ai/ideogram/character/edit`: Character edit generation only - edit poses, expressions, or clothing while preserving character identity
    - `fal-ai/qwen-image`: Text-to-image generation only - advanced image generation with precise text rendering
    - `fal-ai/qwen-image-edit`: Image-to-image generation only - superior image editing with advanced text editing capabilities
    - `fal-ai/sync-lipsync/v2`: Lipsync generation only - synchronize audio with video for realistic lip movements
    - `fal-ai/swin2sr`: Image enhancement generation only - enhance low-resolution images with superior quality for sharper, clearer results. Supports different enhancement tasks: `classical_sr` (default), `compressed_sr` (for JPEG artifacts), `real_sr` (for real-world low-res images)
    - `easel-ai/advanced-face-swap`: Face swap generation only - swap faces of one or two people at once, while preserving user and scene details
    
    **Google Veo Models:**
    - `veo-2.0-generate-001`: Text-to-video and image-to-video generation
    - `veo-2.0-generate-exp`: Text-to-video and image-to-video generation (experimental)
    - `veo-3.0-generate-001`: Text-to-video generation (higher quality)
    - `veo-3.0-fast-generate-001`: Text-to-video generation (faster processing)
    - `veo-3.0-generate-preview`: Text-to-video and image-to-video generation (preview quality)
    - `veo-3.0-fast-generate-preview`: Text-to-video and image-to-video generation (fast preview)
     */
    model?: string | null;
    /** Video resolution */
    resolution?: number | null;
    /** Output resolution */
    output_resolution?: number | null;
    /** Video height in pixels */
    height?: number | null;
    /** Video width in pixels */
    width?: number | null;
    /** Number of denoising steps */
    num_steps?: number | null;
    /** Guidance scale for generation */
    guidance_scale?: number | null;
    /** Frames per second */
    fps?: number | null;
    /** Duration in seconds */
    duration?: number | null;
    /** ID of the sequence to add this generation to */
    sequence_id?: string | null;
    /** Upload IDs for different generation types:
    
    - **image-to-video/image-to-image**: Single image file ID
    - **character-edit**: Exactly 3 file IDs - first is source image, second is mask, third is reference image
    - **face-swap**: 1-3 file IDs - face images and target image (can also use URLs via face_image_0, face_image_1, target_image parameters)
     */
    upload_ids?: string[] | null;
    /** Trigger words for initializer concept or captioning with triggers. Each item is a pair
    of [name, class]. Example: [["robby", "dog"], ["sara", "woman"]]
     */
    trigger_words?: string[][] | null;
    /** Whether to keep aspect ratio */
    keep_aspect_ratio?: boolean | null;
    /** Sample shift value */
    sample_shift?: number | null;
    /** Number of images to generate */
    n?: number | null;
    /** Image size (e.g., "1024x1024") */
    size?: string | null;
    /** Control sound for Veo generations.
    - `true`: Enable sound generation
    - `false`: Disable sound generation
    - `null`/omitted: Default behavior (sound disabled)
     */
    sound?: boolean | null;
    /** Rendering speed for Ideogram Character Edit generation */
    rendering_speed?: ("TURBO" | "BALANCED" | "QUALITY") | null;
    /** Color palette for Ideogram Character Edit generation */
    color_palette?: string | null;
    /** 8-character hexadecimal style codes for Ideogram Character Edit */
    style_codes?: string[] | null;
    /** Style type for Ideogram Character Edit generation */
    style?: ("AUTO" | "REALISTIC" | "FICTION") | null;
    /** Use MagicPrompt for Ideogram Character Edit generation */
    expand_prompt?: boolean | null;
    /** Number of images to generate for Ideogram Character Edit */
    num_images?: number | null;
    /** Random seed for consistent Ideogram Character Edit generation */
    seed?: number | null;
    /** Wait for completion in Ideogram Character Edit generation */
    sync_mode?: boolean | null;
    /** URL or base64 data URI of the first face image to swap FROM */
    face_image_0?: string | null;
    /** The gender of the person in the first face image */
    gender_0?: ("male" | "female" | "non-binary") | null;
    /** URL or base64 data URI of the second face image to swap FROM (optional) */
    face_image_1?: string | null;
    /** The gender of the person in the second face image */
    gender_1?: ("male" | "female" | "non-binary") | null;
    /** URL or base64 data URI of the target image to face swap TO */
    target_image?: string | null;
    /** The type of face swap workflow. target_hair = preserve target's hair. user_hair = preserve user's hair. */
    workflow_type?: ("user_hair" | "target_hair") | null;
    /** Apply 2x upscale and boost quality. Upscaling will refine the image and make the subjects brighter. */
    upscale?: boolean | null;
    /** Apply detailer to the image. Detailer will improve certain image details, but slightly increase generation time. */
    detailer?: boolean | null;
    /** LoRA model ID for LoRA generations. When provided, the generation
    will be routed to the lora_generations queue. The hf_lora_id will be
    fetched from the database based on this lora_id.
     */
    lora_id?: string[] | null;
};
export type GenerationV2Response = {
    /** The ID of the created generation */
    generation_id?: string;
    /** The initial status of the generation */
    status?: string;
    /** Success message */
    message?: string;
    /** When the generation was created */
    created_at?: string;
};
export type GenerationsListResponse = {
    /** List of generations */
    generations?: GenerationResponse[];
    /** Total number of generations matching the filters */
    total?: number;
    /** Number of items per page */
    limit?: number;
    /** Offset for pagination */
    offset?: number;
    /** Whether there are more items available */
    has_more?: boolean;
};
export type ErrorResponse = {
    error: {
        /** Machine-readable error code */
        code: string;
        /** Human-readable error message */
        message: string;
        /** Current counted usage for this feature (when applicable) */
        current_usage?: number | null;
        /** Limit for this feature (when applicable) */
        limit?: number | null;
        /** Feature key related to the error (e.g., image, video, lora, text, finetuning) */
        feature?: string | null;
    };
    /** RFC 3339 timestamp when the error occurred */
    timestamp?: string | null;
    /** Correlation/request identifier if available */
    request_id?: string | null;
};
export type EditedImageResponse = {
    id?: string;
    user_id?: string;
    upload_id?: string[];
    sequence_id?: string;
    original_generation_id?: string;
    created_at?: string;
    updated_at?: string;
    generation_type?: string;
    url?: string;
};
export type ModelResponse = {
    /** Unique identifier for the model */
    id?: string;
    /** Model identifier/name (e.g., "fal-ai/wan/v2.2-a14b/text-to-video/turbo") */
    name?: string;
    /** Provider of the model (e.g., "fal-ai", "google") */
    provider?: string;
    /** Array of model types supported by this model */
    model_type?: {
        /** Type of generation supported (e.g., "text-to-video", "image-to-video", "text-to-image") */
        "type"?: string;
        /** Whether this specific model type is active */
        is_active?: boolean;
    }[];
    /** Detailed description of the model and its capabilities */
    description?: string | null;
    /** JSON object describing the fields and their types that this model supports */
    supported_fields?: {
        [key: string]: string;
    };
    /** Name of the processing queue for this model */
    queue_name?: string | null;
    /** Maximum number of concurrent generations allowed for this model */
    max_concurrent?: number | null;
    /** Whether the model is currently active and available for use */
    is_active?: boolean;
    /** Whether finetuning is supported for this model */
    is_finetunable?: boolean;
    /** Indicates if this base model enables multi‑LoRA selection by default */
    has_multilora_selected?: boolean;
    /** When the model was added to the system */
    created_at?: string;
    /** When the model was last updated */
    updated_at?: string;
    memory_request?: string | null;
    memory_limit?: string | null;
    disk_size?: string;
    current_cpu?: number | null;
    current_memory?: number | null;
};
export type ModelListResponse = {
    /** List of models */
    models?: ModelResponse[];
    /** Total number of models matching the filter criteria */
    total?: number;
};
export type UploadedFile = {
    /** Unique identifier for the file */
    id?: string;
    /** Original filename */
    filename?: string;
    /** URL to access the file */
    file_url?: string;
    /** File size in bytes */
    file_size?: number;
    /** MIME type of the file */
    mime_type?: string;
    /** Detected file type */
    file_type?: string;
    /** When the file was uploaded */
    created_at?: string;
};
export type UploadResponse = {
    /** Array of uploaded files */
    files?: UploadedFile[];
    /** Success or error message */
    message?: string;
    /** When the upload was completed */
    created_at?: string;
};
export type FileListResponse = {
    /** Array of user files */
    files?: UploadedFile[];
    /** Total number of files */
    total_count?: number;
    /** Current page number */
    page?: number | null;
    /** Number of files per page */
    per_page?: number | null;
    /** Optional positions for each generation in the playlist */
    positions?: number[];
};
export type CreateDatasetMasterRequest = {
    /** ID of the sequence this dataset belongs to */
    sequence_id: string;
    /** Human readable name of the dataset */
    name: string;
    /** Name of the trigger for this dataset entry */
    trigger_name: string;
    /** Class/category of the trigger */
    trigger_class: string;
};
export type DatasetMasterResponse = {
    /** Unique dataset identifier */
    id?: string;
    /** Duplicate of id for client convenience */
    dataset_id?: string;
    /** ID of the user who owns this dataset */
    user_id?: string;
    /** ID of the sequence this dataset belongs to */
    sequence_id?: string;
    /** Human readable name of the dataset */
    name?: string;
    /** Name of the trigger for this dataset entry */
    trigger_name?: string;
    /** Class/category of the trigger */
    trigger_class?: string;
    /** Timestamp when the dataset was created */
    created_at?: string;
    /** Timestamp when the dataset was last updated */
    updated_at?: string;
};
export type DatasetsMasterListResponse = {
    /** List of datasets */
    datasets?: DatasetMasterResponse[];
    /** Total number of datasets matching the query */
    total?: number;
};
export type UpdateDatasetMasterRequest = {
    /** Updated name */
    name?: string;
    /** Updated trigger name */
    trigger_name?: string;
    /** Updated trigger class */
    trigger_class?: string;
};
export type CreateDatasetRecordRequest = {
    /** ID of the file associated with this record */
    file_id: string;
    /** Caption or description for this record */
    caption: string;
    /** Sequence linked to this record */
    sequence_id?: string | null;
    /** Sequence generation linked to this record */
    sequence_generation_id?: string | null;
    /** Whether the caption contains a trigger word pattern */
    has_trigger_word?: boolean;
};
export type DatasetResponse = {
    id?: string;
    user_id?: string;
    dataset_id?: string | null;
    sequence_id?: string | null;
    sequence_generation_id?: string | null;
    file_id?: string;
    trigger_name?: string | null;
    trigger_class?: string | null;
    caption?: string;
    created_at?: string;
    updated_at?: string;
    is_public?: boolean;
};
export type UpdateDatasetRecordRequest = {
    /** New caption for the dataset record */
    caption: string;
    /** Update whether the caption contains a trigger word pattern */
    has_trigger_word?: boolean;
};
export type Sequence = {
    id?: string;
    name?: string;
    description?: string | null;
    /** Sequence type */
    type_?: "multi-model" | "single-model" | "dataset";
    created_at?: string;
    updated_at?: string;
};
export type CreateSequenceRequest = {
    name: string;
    description?: string | null;
    /** Optional sequence type (defaults to multi-model) */
    type_?: "multi-model" | "single-model" | "dataset";
};
export type SequenceWithGenerations = Sequence & {
    generations?: GenerationResponse[];
};
export type UpdateSequenceRequest = {
    name?: string;
    description?: string;
    /** Sequence type */
    type_?: "multi-model" | "single-model" | "dataset";
};
export type AddGenerationsRequest = {
    generation_ids: string[];
    /** Optional positions for each generation */
    positions?: number[];
};
export type Playlist = {
    id?: string;
    name?: string;
    description?: string | null;
    /** Unique token for sharing the playlist */
    share_token?: string | null;
    /** Whether the playlist is publicly accessible */
    is_public?: boolean;
    created_at?: string;
    updated_at?: string;
};
export type CreatePlaylistRequest = {
    /** Name of the playlist */
    name: string;
    /** Optional description of the playlist */
    description?: string | null;
    /** Whether the playlist should be publicly accessible */
    is_public?: boolean;
};
export type PlaylistWithGenerations = Playlist & {
    generations?: GenerationResponse[];
};
export type UpdatePlaylistRequest = {
    /** New name for the playlist */
    name?: string;
    /** New description for the playlist */
    description?: string | null;
    /** Whether the playlist should be publicly accessible */
    is_public?: boolean;
};
export type AddGenerationsToPlaylistRequest = {
    /** Array of generation IDs to add to the playlist */
    generation_ids: string[];
};
export type ChangeUserGenerationPermission = {
    /** UUID of the user whose generation permission is being updated */
    user_id: string;
    /** Set `true` to enable, `false` to disable */
    enable: boolean;
};
export type ChangeUserActivation = {
    /** UUID of the user whose account activation is being updated */
    user_id: string;
    /** Set `true` to activate, `false` to deactivate */
    account_activated: boolean;
};
export type ChangeAdminRole = {
    /** UUID of the user whose role is being changed */
    user_id: string;
    /** The new role to assign */
    role: "superuser" | "admin" | "user";
};
export type AdminFinetuningJob = {
    id?: string;
    user_id?: string;
    user_name?: string | null;
    sequence_id?: string;
    name?: string;
    created_at?: string;
    updated_at?: string;
    datasets_count?: number | null;
    records_count?: number | null;
    latest_status?: string | null;
    latest_status_at?: string | null;
    lora_model_id?: string | null;
    hf_url?: string | null;
};
export type AdminLatestFinetuningStatus = {
    finetuning_id?: string;
    status?: string;
    timestamp?: string;
};
export type FinetuningStatus = {
    id?: string;
    finetuning_id?: string;
    status?: string;
    timestamp?: string;
    agent?: string;
    created_at?: string;
    updated_at?: string;
    external_id?: string | null;
    response?: object | null;
};
export type FinetuningItem = {
    id?: string;
    user_id?: string;
    user_name?: string | null;
    sequence_id?: string;
    name?: string;
    request?: object | null;
    metadata?: object | null;
    model_path?: string | null;
    created_at?: string;
    updated_at?: string;
};
export type LoraModelResponse = {
    /** Unique LoRA model identifier */
    id?: string;
    /** ID of the user who owns this LoRA model */
    user_id?: string;
    /** Name of the LoRA model */
    name?: string;
    /** Whether the LoRA model is public */
    is_public?: boolean;
    /** ID of the base model this LoRA is based on */
    base_model_id?: string | null;
    /** Timestamp when the LoRA model was created */
    created_at?: string;
    /** Timestamp when the LoRA model was last updated */
    updated_at?: string;
    /** Whether the LoRA model is deleted */
    is_deleted?: boolean;
    /** Additional structured metadata for the LoRA model (e.g., characters array) */
    metadata?: object | null;
};
export type FinetuningTree = {
    finetuning?: FinetuningItem;
    sequence?: Sequence;
    datasets?: object[];
    timeline?: FinetuningStatus[];
    lora_model?: LoraModelResponse;
};
export type NewPlaylistExplore = {
    playlist_id: string;
    label: string;
};
export type Label = {
    id?: string;
    name?: string;
    playlist_id?: string | null;
    color?: string | null;
};
export type CreateLabelRequest = {
    playlist_id: string;
    label_id: string;
};
export type TriggerFinetuningRequest = {
    /** ID of the sequence to finetune on */
    sequence_id: string;
    /** Name for the finetuning job */
    name: string;
    /** ID of the base model to use for finetuning (optional, defaults to Qwen/Qwen-Image if not provided) */
    base_model_id?: string;
    /** Number of training steps to run (defaults to 1000) */
    steps?: number;
};
export type TriggerFinetuningResponse = {
    /** ID of the created finetuning job */
    finetuning_id?: string;
    message?: string;
    /** Current status of the finetuning job */
    status?: string;
    /** Number of dataset records queued for training */
    records_count?: number;
};
export type FinetuningDetailedResponse = {
    id?: string;
    user_id?: string;
    sequence_id?: string;
    name?: string;
    model_path?: string | null;
    created_at?: string;
    updated_at?: string;
    statuses?: FinetuningStatus[];
    lora_model_id?: string | null;
    lora_model?: LoraModelResponse;
};
export type FinetuningsListResponse = {
    finetunings?: FinetuningDetailedResponse[];
    /** Total number of finetuning jobs */
    total?: number;
};
export type FinetuningDataset = {
    trigger_name: string;
    upload_ids: string[];
};
export type FinetuningRequestV2 = {
    /** ID of the sequence to finetune on */
    sequence_id: string;
    /** Name for the finetuning job */
    name: string;
    /** Number of training steps */
    steps: number;
    /** ID of the base model to use for finetuning */
    base_model_id: string;
    datasets: FinetuningDataset[];
};
export type LoraModelResponseSequence = {
    /** Unique LoRA model identifier */
    id: string;
    /** ID of the user who owns this LoRA model */
    user_id: string;
    /** Name of the LoRA model */
    name?: string;
    /** Whether the LoRA model is public */
    is_public?: boolean;
    /** ID of the base model this LoRA is based on */
    base_model_id?: string | null;
    /** Timestamp when the LoRA model was created */
    created_at?: string;
    /** Timestamp when the LoRA model was last updated */
    updated_at?: string;
    /** Whether the LoRA model is deleted */
    is_deleted?: boolean;
    /** Additional structured metadata for the LoRA model (e.g., characters array) */
    metadata?: object | null;
    /** The sequence id corresponding to the finetuning id */
    sequence_id?: string | null;
    /** Number of finetuning steps used to train this LoRA model */
    steps?: number | null;
};
export type LoraModelsListResponseSequence = {
    /** List of LoRA models */
    lora_models?: LoraModelResponseSequence[];
    /** Total number of LoRA models matching the filter criteria */
    total?: number;
};
export type UpdateLoraModelRequest = {
    /** LoRA model ID (required for update; optional for creation) */
    lora_id: string;
    /** Display Name of the LoRA model */
    name: string;
};
export type UpdateLoraModelResponse = {
    /** Operation status message */
    message?: string;
    /** The ID of the created or updated LoRA model */
    lora_model_id?: string;
    /** The updated display name of the LoRA model */
    name?: string;
    /** Timestamp of the update */
    updated_at?: string;
};
export type CreateSubscriptionRequest = {
    /** Optional custom subscription ID */
    subscription_id?: string | null;
};
export type CreateSubscriptionResponse = {
    /** The subscription ID */
    subscription_id?: string;
    /** The subscription plan */
    plan?: string;
    /** The subscription status */
    status?: string;
    /** The Lago subscription ID */
    lago_id?: string;
    /** Success message */
    message?: string;
};
export type SubscriptionInfo = {
    /** The subscription ID */
    subscription_id?: string;
    /** The subscription plan */
    plan?: string;
    /** The subscription status */
    status?: string;
    /** The Lago subscription ID */
    lago_id?: string;
    /** When the subscription was created */
    created_at?: string;
    /** When the subscription started */
    started_at?: string | null;
    /** When the subscription ended */
    ended_at?: string | null;
};
export type ListSubscriptionsResponse = {
    /** List of subscriptions */
    subscriptions?: SubscriptionInfo[];
    /** Total number of subscriptions */
    total?: number;
};
export type CreateWalletRequest = {
    /** Name of the wallet */
    name: string;
    /** Type of wallet to create */
    wallet_type: "prepaid" | "hybrid" | "promotional" | "custom_rate";
    /** Amount of paid credits */
    paid_credits?: number | null;
    /** Amount of granted credits */
    granted_credits?: number | null;
    /** Rate amount for custom rate wallets */
    rate_amount?: number | null;
    /** Currency code (e.g., USD) */
    currency?: string | null;
    /** Wallet expiration date in ISO 8601 format */
    expiration_at?: string | null;
};
export type CreateWalletResponse = {
    /** The wallet ID */
    wallet_id?: string;
    /** Name of the wallet */
    name?: string;
    /** Type of wallet */
    wallet_type?: string;
    /** Amount of paid credits */
    paid_credits?: number;
    /** Amount of granted credits */
    granted_credits?: number;
    /** Rate amount */
    rate_amount?: number;
    /** Currency code */
    currency?: string;
    /** Total wallet balance (paid + granted credits) */
    balance?: number;
    /** Wallet status */
    status?: string;
    /** The Lago wallet ID */
    lago_id?: string;
    /** Success message */
    message?: string;
};
export type WalletInfo = {
    /** The wallet ID */
    wallet_id?: string;
    /** Name of the wallet */
    name?: string;
    /** Type of wallet */
    wallet_type?: string;
    /** Amount of paid credits */
    paid_credits?: number;
    /** Amount of granted credits */
    granted_credits?: number;
    /** Rate amount */
    rate_amount?: number;
    /** Currency code */
    currency?: string;
    /** Total wallet balance (paid + granted credits) */
    balance?: number;
    /** Wallet status */
    status?: string;
    /** The Lago wallet ID */
    lago_id?: string;
    /** When the wallet was created */
    created_at?: string;
    /** When the wallet was last updated */
    updated_at?: string;
};
export type ListWalletsResponse = {
    /** List of wallets */
    wallets?: WalletInfo[];
    /** Total number of wallets */
    total?: number;
};
export type UpdateWalletCreditsRequest = {
    /** New amount of paid credits */
    paid_credits: number;
    /** New amount of granted credits */
    granted_credits: number;
};
export type CheckoutUrlResponse = {
    /** Stripe checkout URL for adding payment methods */
    checkout_url?: string;
    /** When the checkout URL expires (24 hours from generation) */
    expires_at?: string;
    /** Human-readable message about the checkout URL */
    message?: string;
};
export type WalletRechargeResponse = {
    /** Whether the operation was successful */
    success?: boolean;
    /** Status message about wallet recharge setup */
    message?: string;
    /** Checkout URL if payment method needs to be set up (null if already set up) */
    checkout_url?: string | null;
};
export type RechargeWalletRequest = {
    /** Amount of paid credits to add to the wallet */
    paid_credits: number;
    /** Optional amount of granted (free) credits to add to the wallet */
    granted_credits?: number;
};
export type RechargeWalletResponse = {
    /** The wallet transaction ID from Lago */
    transaction_id?: string;
    /** The wallet ID that was recharged */
    wallet_id?: string;
    /** Amount of paid credits that were added */
    paid_credits?: number;
    /** Amount of granted credits that were added */
    granted_credits?: number;
    /** Transaction status (e.g., "settled", "pending", "unknown") */
    status?: string;
    /** Success message describing the transaction */
    message?: string;
};
export type CreateRechargeCheckoutRequest = {
    /** The wallet ID to recharge (must match path parameter) */
    wallet_id: string;
    /** Amount to charge in currency units (e.g., 50.0 for $50) */
    amount: number;
    /** Currency code (defaults to USD) */
    currency?: string;
};
export type RechargeCheckoutResponse = {
    /** Stripe Checkout Session ID */
    checkout_session_id?: string;
    /** Stripe Checkout URL to redirect the user to for payment */
    checkout_url?: string;
    /** Amount being charged */
    amount?: number;
    /** Currency code */
    currency?: string;
    /** The wallet ID that will be recharged after successful payment */
    wallet_id?: string;
    /** Success message */
    message?: string;
};
export type CheckoutUrlData = {
    /** Lago customer ID */
    lago_customer_id: string;
    /** External customer ID */
    external_customer_id: string;
    /** Payment provider (e.g., "stripe") */
    payment_provider: string;
    /** Stripe checkout URL for adding payment methods */
    checkout_url: string;
};
export type LagoWebhookPayload = {
    /** Type of webhook event (e.g., "customer.checkout_url_generated") */
    webhook_type: string;
    /** Type of object in the webhook payload */
    object_type: string;
    payment_provider_customer_checkout_url: CheckoutUrlData;
};
export type WebhookResponse = {
    /** Whether the webhook was processed successfully */
    success?: boolean;
    /** Response message */
    message?: string;
};
/**
 * Google OAuth2 Login
 */
export declare function getV1AuthGoogle(opts?: Oazapfts.RequestOpts): Promise<never>;
/**
 * Google OAuth2 Callback
 */
export declare function postV1AuthGoogleCallback(body: {
    /** The authorization code received from Google */
    code: string;
}, opts?: Oazapfts.RequestOpts): Promise<AuthResponse>;
/**
 * Get Current User
 */
export declare function getV1AuthMe(opts?: Oazapfts.RequestOpts): Promise<User>;
/**
 * Get Account Status
 */
export declare function getV1UsersAccountStatus(opts?: Oazapfts.RequestOpts): Promise<AccountStatus>;
/**
 * Get User Plan Usage
 */
export declare function getUserUsage(userId: string, opts?: Oazapfts.RequestOpts): Promise<UserUsageResponse>;
/**
 * Get User Plan Usage (Admin)
 */
export declare function getAdminUserUsage(userId: string, opts?: Oazapfts.RequestOpts): Promise<UserUsageResponse>;
/**
 * Set User Limits
 */
export declare function setUserLimits(userLimitsRequest: UserLimitsRequest, opts?: Oazapfts.RequestOpts): Promise<SetUserLimitsResponse>;
/**
 * List User Limit History
 */
export declare function getUserLimits(userId: string, opts?: Oazapfts.RequestOpts): Promise<UserLimitsResponse>;
/**
 * Create API Key
 */
export declare function postV1ApiKeys(createApiKeyRequest: CreateApiKeyRequest, opts?: Oazapfts.RequestOpts): Promise<ApiKey>;
/**
 * List API Keys
 */
export declare function getV1ApiKeys(opts?: Oazapfts.RequestOpts): Promise<ApiKey[]>;
/**
 * Delete API Key
 */
export declare function deleteV1ApiKeysById(id: string, opts?: Oazapfts.RequestOpts): Promise<never>;
/**
 * Explore Generations For labels
 */
export declare function getV1LabelsGenerations(labelId: string, { page, limit, $type, sort }?: {
    page?: number;
    limit?: number;
    $type?: string;
    sort?: "newest" | "popular" | "trending";
}, opts?: Oazapfts.RequestOpts): Promise<{
    /** Array of public generations */
    data?: ExploreGeneration[];
    pagination?: {
        /** Current page number */
        page?: number;
        /** Number of items per page */
        limit?: number;
        /** Whether there are more items available */
        has_more?: boolean;
    };
    filters?: {
        /** Applied type filter */
        "type"?: string | null;
        /** Applied sort order */
        sort?: string;
    };
}>;
/**
 * Like a Generation
 */
export declare function postV1GenerationsByIdLike(id: string, opts?: Oazapfts.RequestOpts): Promise<{
    message?: string;
    generation_id?: string;
}>;
/**
 * Unlike a Generation
 */
export declare function deleteV1GenerationsByIdLike(id: string, opts?: Oazapfts.RequestOpts): Promise<{
    message?: string;
    generation_id?: string;
}>;
/**
 * Get Generation Like Count
 */
export declare function getV1GenerationsByIdLikesCount(id: string, opts?: Oazapfts.RequestOpts): Promise<{
    generation_id?: string;
    like_count?: number;
}>;
/**
 * List Liked Generations
 */
export declare function getV1UsersMeLikedGenerations({ limit, offset }?: {
    limit?: number;
    offset?: number;
}, opts?: Oazapfts.RequestOpts): Promise<GenerationResponse[]>;
/**
 * Create Unified Generation (v2)
 */
export declare function postV1Generations(generationV2Request: GenerationV2Request, opts?: Oazapfts.RequestOpts): Promise<GenerationV2Response>;
/**
 * List User Generations (v2)
 */
export declare function getV1Generations({ status, $type, limit, offset, sortBy, search }?: {
    status?: "pending" | "processing" | "completed" | "failed";
    $type?: string;
    limit?: number;
    offset?: number;
    sortBy?: "newest" | "oldest" | "views" | "likes";
    search?: string;
}, opts?: Oazapfts.RequestOpts): Promise<GenerationsListResponse>;
/**
 * Get Generation (v2)
 */
export declare function getV1GenerationsById(id: string, opts?: Oazapfts.RequestOpts): Promise<GenerationResponse>;
/**
 * Delete Generation
 */
export declare function deleteV1GenerationsById(id: string, opts?: Oazapfts.RequestOpts): Promise<{
    message?: string;
    generation_id?: string;
}>;
/**
 * Get Public Generation
 */
export declare function getV1GenerationsByIdPublic(id: string, opts?: Oazapfts.RequestOpts): Promise<GenerationResponse>;
/**
 * Edit an existing image generation
 */
export declare function editImageGeneration(body: {
    /** Type of the generation (should be "image-edited"). */
    generation_type: "image-edited";
    /** List of upload UUIDs associated with the edit. */
    upload_ids: string[];
    /** The ID of the original generation being edited. */
    original_generation_id: string;
    /** The sequence ID associated with this generation. */
    sequence_id: string;
}, opts?: Oazapfts.RequestOpts): Promise<{
    /** The ID of the new edited generation. */
    id?: string;
    status?: string;
}>;
/**
 * Get all edited generations for a specific generation and sequence
 */
export declare function getAllEditedGenerations(generationId: string, sequenceId: string, authorization: string, opts?: Oazapfts.RequestOpts): Promise<EditedImageResponse[]>;
/**
 * List Models
 */
export declare function getV1Models({ provider, modelType, isActive, name, limit, offset }?: {
    provider?: string;
    modelType?: string;
    isActive?: boolean;
    name?: string;
    limit?: number;
    offset?: number;
}, opts?: Oazapfts.RequestOpts): Promise<{
    models?: ModelResponse[];
    /** Total number of models matching the filter */
    total?: number;
}>;
/**
 * Get Model by ID
 */
export declare function getV1ModelsById(id: string, opts?: Oazapfts.RequestOpts): Promise<ModelResponse>;
/**
 * List Finetunable Base Models
 */
export declare function getV1FinetuningBaseModels(opts?: Oazapfts.RequestOpts): Promise<ModelListResponse>;
/**
 * Upload Files
 */
export declare function postV1Files(body: {
    /** Files to upload (max 10) */
    file?: Blob[];
}, opts?: Oazapfts.RequestOpts): Promise<UploadResponse>;
/**
 * Get User Files
 */
export declare function getV1Files(opts?: Oazapfts.RequestOpts): Promise<FileListResponse>;
/**
 * Delete User File
 */
export declare function deleteV1FilesByFileId(fileId: string, opts?: Oazapfts.RequestOpts): Promise<never>;
/**
 * Check File Existence
 */
export declare function getV1FilesByFileHash(fileHash: string, opts?: Oazapfts.RequestOpts): Promise<{
    exists?: boolean;
    message?: string;
}>;
/**
 * Create Dataset
 */
export declare function postV1Datasets(createDatasetMasterRequest: CreateDatasetMasterRequest, opts?: Oazapfts.RequestOpts): Promise<DatasetMasterResponse>;
/**
 * List Datasets
 */
export declare function getV1Datasets({ limit, offset }?: {
    limit?: number;
    offset?: number;
}, opts?: Oazapfts.RequestOpts): Promise<DatasetsMasterListResponse>;
/**
 * Get Dataset
 */
export declare function getV1DatasetsByDatasetId(datasetId: string, opts?: Oazapfts.RequestOpts): Promise<DatasetMasterResponse>;
/**
 * Update Dataset
 */
export declare function patchV1DatasetsByDatasetId(datasetId: string, updateDatasetMasterRequest: UpdateDatasetMasterRequest, opts?: Oazapfts.RequestOpts): Promise<DatasetMasterResponse>;
/**
 * Delete Dataset
 */
export declare function deleteV1DatasetsByDatasetId(datasetId: string, opts?: Oazapfts.RequestOpts): Promise<{
    message?: string;
    dataset?: DatasetMasterResponse;
}>;
/**
 * Create Dataset Record
 */
export declare function postV1DatasetsRecords(datasetId: string, createDatasetRecordRequest: CreateDatasetRecordRequest, opts?: Oazapfts.RequestOpts): Promise<DatasetResponse>;
/**
 * List Dataset Records
 */
export declare function getV1DatasetsRecords(datasetId: string, { limit, offset }?: {
    limit?: number;
    offset?: number;
}, opts?: Oazapfts.RequestOpts): Promise<{
    datasets?: DatasetResponse[];
    total?: number;
}>;
/**
 * Update Dataset Record
 */
export declare function patchV1DatasetsRecordsById(datasetId: string, recordId: string, updateDatasetRecordRequest: UpdateDatasetRecordRequest, opts?: Oazapfts.RequestOpts): Promise<DatasetResponse>;
/**
 * Delete Dataset Record
 */
export declare function deleteV1DatasetsRecordsById(datasetId: string, recordId: string, opts?: Oazapfts.RequestOpts): Promise<{
    message?: string;
    record?: DatasetResponse;
}>;
/**
 * List Sequences
 */
export declare function getV1Sequences(opts?: Oazapfts.RequestOpts): Promise<Sequence[]>;
/**
 * Create Sequence
 */
export declare function postV1Sequences(createSequenceRequest: CreateSequenceRequest, opts?: Oazapfts.RequestOpts): Promise<Sequence>;
/**
 * Get Sequence
 */
export declare function getV1SequencesBySequenceId(sequenceId: string, opts?: Oazapfts.RequestOpts): Promise<SequenceWithGenerations>;
/**
 * Update Sequence
 */
export declare function patchV1SequencesBySequenceId(sequenceId: string, updateSequenceRequest: UpdateSequenceRequest, opts?: Oazapfts.RequestOpts): Promise<Sequence>;
/**
 * Delete Sequence
 */
export declare function deleteV1SequencesBySequenceId(sequenceId: string, opts?: Oazapfts.RequestOpts): Promise<{
    message?: string;
    sequence_id?: string;
}>;
/**
 * List Datasets by Sequence
 */
export declare function getV1SequencesBySequenceIdDatasets(sequenceId: string, { limit, offset }?: {
    limit?: number;
    offset?: number;
}, opts?: Oazapfts.RequestOpts): Promise<DatasetsMasterListResponse>;
/**
 * Add Generations to Sequence
 */
export declare function postV1SequencesBySequenceIdGenerations(sequenceId: string, addGenerationsRequest: AddGenerationsRequest, opts?: Oazapfts.RequestOpts): Promise<{
    message?: string;
    sequence_id?: string;
    generation_ids?: string[];
}>;
/**
 * Remove Generation from Sequence
 */
export declare function deleteV1SequencesBySequenceIdGenerationsAndGenerationId(sequenceId: string, generationId: string, opts?: Oazapfts.RequestOpts): Promise<{
    message?: string;
    sequence_id?: string;
    generation_id?: string;
}>;
/**
 * List Playlists
 */
export declare function getV1Playlists(opts?: Oazapfts.RequestOpts): Promise<Playlist[]>;
/**
 * Create Playlist
 */
export declare function postV1Playlists(createPlaylistRequest: CreatePlaylistRequest, opts?: Oazapfts.RequestOpts): Promise<Playlist>;
/**
 * Get Playlist
 */
export declare function getV1PlaylistsByPlaylistId(playlistId: string, opts?: Oazapfts.RequestOpts): Promise<PlaylistWithGenerations>;
/**
 * Update Playlist
 */
export declare function patchV1PlaylistsByPlaylistId(playlistId: string, updatePlaylistRequest: UpdatePlaylistRequest, opts?: Oazapfts.RequestOpts): Promise<Playlist>;
/**
 * Delete Playlist
 */
export declare function deleteV1PlaylistsByPlaylistId(playlistId: string, opts?: Oazapfts.RequestOpts): Promise<never>;
/**
 * Add Generations to Playlist
 */
export declare function postV1PlaylistsByPlaylistIdGenerations(playlistId: string, addGenerationsToPlaylistRequest: AddGenerationsToPlaylistRequest, opts?: Oazapfts.RequestOpts): Promise<{
    message?: string;
}>;
/**
 * Remove Generation from Playlist
 */
export declare function deleteV1PlaylistsByPlaylistIdGenerationsAndGenerationId(playlistId: string, generationId: string, opts?: Oazapfts.RequestOpts): Promise<{
    message?: string;
}>;
/**
 * Get Shared Playlist
 */
export declare function getV1PlaylistsSharedByShareToken(shareToken: string, opts?: Oazapfts.RequestOpts): Promise<PlaylistWithGenerations>;
/**
 * Proxy S3 Media
 */
export declare function getV1ProxyMediaByS3Path(s3Path: string, opts?: Oazapfts.RequestOpts): Promise<Blob>;
/**
 * Get All Users
 */
export declare function getV1AdminUsers(opts?: Oazapfts.RequestOpts): Promise<User[]>;
/**
 * Change User Generation Permission
 */
export declare function postV1AdminChangeGenerationPermission(changeUserGenerationPermission: ChangeUserGenerationPermission, opts?: Oazapfts.RequestOpts): Promise<{
    message?: string;
}>;
/**
 * Change User Account Activation Status
 */
export declare function postV1AdminUsersActivationStatus(changeUserActivation: ChangeUserActivation, opts?: Oazapfts.RequestOpts): Promise<string>;
/**
 * Soft Delete a User
 */
export declare function deleteV1AdminUserById(id: string, opts?: Oazapfts.RequestOpts): Promise<never>;
/**
 * Change User Role
 */
export declare function postV1AdminChangeUserRole(changeAdminRole: ChangeAdminRole, opts?: Oazapfts.RequestOpts): Promise<User>;
/**
 * Get User Role
 */
export declare function getV1AdminUserRoleById(id: string, opts?: Oazapfts.RequestOpts): Promise<string>;
/**
 * Finetuning queue metrics
 */
export declare function getV1AdminQueuesFinetuningMetrics({ window }?: {
    window?: "1h" | "24h" | "7d" | "all";
}, opts?: Oazapfts.RequestOpts): Promise<{
    queue_length?: number;
    status_queue_length?: number;
    oldest_pending_created_at?: string | null;
    newest_pending_created_at?: string | null;
}>;
/**
 * Peek finetuning queue head (non-destructive)
 */
export declare function getV1AdminQueuesFinetuningPeek({ limit }?: {
    limit?: number;
}, opts?: Oazapfts.RequestOpts): Promise<{
    pending?: {
        finetuning_id?: string;
        created_at?: string;
        steps?: number | null;
        datasets_count?: number;
        records_count?: number;
        triggers?: string[][];
    }[];
}>;
/**
 * List finetuning jobs (admin)
 */
export declare function getV1AdminFinetuningJobs({ mode, status, userId, sequenceId, window, limit, offset }?: {
    mode?: "finetuning" | "finetuning_status";
    status?: string;
    userId?: string;
    sequenceId?: string;
    window?: "1h" | "24h" | "7d" | "all";
    limit?: number;
    offset?: number;
}, opts?: Oazapfts.RequestOpts): Promise<{
    jobs?: AdminFinetuningJob[];
    total?: number;
    limit?: number;
    offset?: number;
}>;
/**
 * List latest finetuning statuses (admin)
 */
export declare function getV1AdminFinetuningStatusLatest({ status, userId, sequenceId, window, limit, offset }?: {
    status?: string;
    userId?: string;
    sequenceId?: string;
    window?: "1h" | "24h" | "7d" | "all";
    limit?: number;
    offset?: number;
}, opts?: Oazapfts.RequestOpts): Promise<{
    statuses?: AdminLatestFinetuningStatus[];
    total?: number;
    limit?: number;
    offset?: number;
}>;
/**
 * Finetuning timeline (admin)
 */
export declare function getV1AdminFinetuningTimeline(id: string, opts?: Oazapfts.RequestOpts): Promise<{
    statuses?: FinetuningStatus[];
}>;
/**
 * Finetuning drilldown tree (admin)
 */
export declare function getV1AdminFinetuningTree(id: string, opts?: Oazapfts.RequestOpts): Promise<FinetuningTree>;
/**
 * List All Generations
 */
export declare function getV1AdminGenerations({ limit, offset, sortBy, status, $type, loraId, search }?: {
    limit?: number;
    offset?: number;
    sortBy?: "newest" | "oldest" | "views" | "likes";
    status?: string;
    $type?: string;
    loraId?: string;
    search?: string;
}, opts?: Oazapfts.RequestOpts): Promise<GenerationsListResponse>;
/**
 * Create Generation (admin)
 */
export declare function postV1AdminGenerations(generationV2Request: GenerationV2Request, opts?: Oazapfts.RequestOpts): Promise<GenerationV2Response>;
/**
 * Assign a label to a playlist
 */
export declare function postV1AdminPlaylistsAssignlabel(newPlaylistExplore: NewPlaylistExplore, opts?: Oazapfts.RequestOpts): Promise<NewPlaylistExplore>;
/**
 * Get generation logs
 */
export declare function getV1AdminGenerationLogs(id: string, opts?: Oazapfts.RequestOpts): Promise<{
    logs?: {
        [key: string]: any;
    }[];
}>;
/**
 * Get all playlists (admin)
 */
export declare function getV1AdminPlaylists(opts?: Oazapfts.RequestOpts): Promise<Playlist[]>;
/**
 * Create a new playlist (admin)
 */
export declare function postV1AdminPlaylists(createPlaylistRequest: CreatePlaylistRequest, opts?: Oazapfts.RequestOpts): Promise<Playlist>;
/**
 * Add generations to a playlist (admin)
 */
export declare function postV1AdminPlaylistsByPlaylistIdGenerations(playlistId: string, addGenerationsRequest: AddGenerationsRequest, opts?: Oazapfts.RequestOpts): Promise<{
    message?: string;
}>;
/**
 * Get Playlist
 */
export declare function getV1AdminPlaylist(playlistId: string, opts?: Oazapfts.RequestOpts): Promise<never>;
/**
 * Update Playlist
 */
export declare function updateV1AdminPlaylist(playlistId: string, updatePlaylistRequest: UpdatePlaylistRequest, opts?: Oazapfts.RequestOpts): Promise<never>;
/**
 * Delete Playlist
 */
export declare function deleteV1AdminPlaylistsByPlaylistId(playlistId: string, opts?: Oazapfts.RequestOpts): Promise<never>;
/**
 * List Models
 */
export declare function getV1AdminModels({ provider, modelType, isActive, name, limit, offset }?: {
    provider?: string;
    modelType?: string;
    isActive?: boolean;
    name?: string;
    limit?: number;
    offset?: number;
}, opts?: Oazapfts.RequestOpts): Promise<ModelListResponse>;
/**
 * Enable Model
 */
export declare function postV1AdminModelsByIdEnable(id: string, opts?: Oazapfts.RequestOpts): Promise<PlaylistWithGenerations>;
/**
 * Disable Model
 */
export declare function postV1AdminModelsByIdDisable(id: string, updatePlaylistRequest: UpdatePlaylistRequest, opts?: Oazapfts.RequestOpts): Promise<Playlist>;
/**
 * List LoRA Models (admin)
 */
export declare function getV1AdminLoraModels({ isPublic, baseModelId, userId, search, limit, offset }?: {
    isPublic?: boolean;
    baseModelId?: string;
    userId?: string;
    search?: string;
    limit?: number;
    offset?: number;
}, opts?: Oazapfts.RequestOpts): Promise<{
    lora_models?: (LoraModelResponse & {
        user_name?: string | null;
    })[];
    total?: number;
}>;
/**
 * Get LoRA Model (admin)
 */
export declare function getV1AdminLoraModelById(id: string, opts?: Oazapfts.RequestOpts): Promise<LoraModelResponse & {
    user_name?: string | null;
}>;
/**
 * Get all labels
 */
export declare function getV1Labels(opts?: Oazapfts.RequestOpts): Promise<Label[]>;
/**
 * Create Prompt Enhancement Generation
 */
export declare function postV1PromptEnhancer(generationV2Request: GenerationV2Request, opts?: Oazapfts.RequestOpts): Promise<GenerationV2Response>;
/**
 * Create Captioning Generation
 */
export declare function postV1Captioning(generationV2Request: GenerationV2Request, opts?: Oazapfts.RequestOpts): Promise<GenerationV2Response>;
/**
 * Create Human Generation
 */
export declare function postV1HumanGeneration(generationV2Request: GenerationV2Request, opts?: Oazapfts.RequestOpts): Promise<GenerationV2Response>;
/**
 * Assign a label to a playlist
 */
export declare function assignPlaylistLabelPost(createLabelRequest: CreateLabelRequest, opts?: Oazapfts.RequestOpts): Promise<never>;
/**
 * Force assign a label to a playlist
 */
export declare function assignPlaylistLabelPut(createLabelRequest: CreateLabelRequest, opts?: Oazapfts.RequestOpts): Promise<unknown>;
/**
 * Trigger Finetuning
 */
export declare function triggerFinetuning(triggerFinetuningRequest: TriggerFinetuningRequest, opts?: Oazapfts.RequestOpts): Promise<TriggerFinetuningResponse>;
/**
 * List Finetuning Jobs
 */
export declare function listFinetunings(opts?: Oazapfts.RequestOpts): Promise<FinetuningsListResponse>;
/**
 * Get Finetuning Job
 */
export declare function getFinetuning(id: string, opts?: Oazapfts.RequestOpts): Promise<FinetuningDetailedResponse>;
/**
 * List statuses for a finetuning job
 */
export declare function getFinetuningStatuses(id: string, opts?: Oazapfts.RequestOpts): Promise<{
    statuses?: FinetuningStatus[];
}>;
/**
 * List finetuning jobs for a sequence
 */
export declare function listFinetuningsBySequence(sequenceId: string, opts?: Oazapfts.RequestOpts): Promise<{
    finetunings?: FinetuningDetailedResponse[];
    total?: number;
}>;
/**
 * Trigger Finetuning V2 (Easy Finetuning)
 */
export declare function triggerFinetuningV2(finetuningRequestV2: FinetuningRequestV2, opts?: Oazapfts.RequestOpts): Promise<{
    /** ID of the created finetuning job */
    finetuning_id?: string;
}>;
/**
 * List LoRA Models
 */
export declare function listLoraModels({ isPublic, baseModelId, limit, offset }?: {
    isPublic?: boolean;
    baseModelId?: string;
    limit?: number;
    offset?: number;
}, opts?: Oazapfts.RequestOpts): Promise<LoraModelsListResponseSequence>;
/**
 * Update a LoRA Model display name
 */
export declare function postV1LoraModels(updateLoraModelRequest: UpdateLoraModelRequest, opts?: Oazapfts.RequestOpts): Promise<UpdateLoraModelResponse>;
/**
 * Get LoRA Model
 */
export declare function getLoraModel(id: string, opts?: Oazapfts.RequestOpts): Promise<LoraModelResponse>;
/**
 * Toggle LoRA model visibility
 */
export declare function toggleLoraModelVisibility(id: string, opts?: Oazapfts.RequestOpts): Promise<{
    message?: string;
    lora_model_id?: string;
    is_public?: boolean;
}>;
/**
 * Soft delete a LoRA model
 */
export declare function deleteLoraModel(id: string, opts?: Oazapfts.RequestOpts): Promise<{
    message?: string;
    lora_model_id?: string;
    is_deleted?: boolean;
    updated_at?: string;
}>;
/**
 * Create Subscription
 */
export declare function createSubscription(createSubscriptionRequest: CreateSubscriptionRequest, opts?: Oazapfts.RequestOpts): Promise<CreateSubscriptionResponse>;
/**
 * List Subscriptions
 */
export declare function listSubscriptions(opts?: Oazapfts.RequestOpts): Promise<ListSubscriptionsResponse>;
/**
 * Get Subscription
 */
export declare function getSubscription(subscriptionId: string, opts?: Oazapfts.RequestOpts): Promise<SubscriptionInfo>;
/**
 * Cancel Subscription
 */
export declare function cancelSubscription(subscriptionId: string, opts?: Oazapfts.RequestOpts): Promise<never>;
/**
 * Create Wallet
 */
export declare function createWallet(createWalletRequest: CreateWalletRequest, opts?: Oazapfts.RequestOpts): Promise<CreateWalletResponse>;
/**
 * List Wallets
 */
export declare function listWallets(opts?: Oazapfts.RequestOpts): Promise<ListWalletsResponse>;
/**
 * Get Wallet
 */
export declare function getWallet(walletId: string, opts?: Oazapfts.RequestOpts): Promise<WalletInfo>;
/**
 * Update Wallet Credits
 */
export declare function updateWalletCredits(walletId: string, updateWalletCreditsRequest: UpdateWalletCreditsRequest, opts?: Oazapfts.RequestOpts): Promise<WalletInfo>;
/**
 * Generate Checkout URL
 */
export declare function generateCheckoutUrl(opts?: Oazapfts.RequestOpts): Promise<CheckoutUrlResponse>;
/**
 * Get Wallet Recharge Status
 */
export declare function getWalletRechargeStatus(opts?: Oazapfts.RequestOpts): Promise<WalletRechargeResponse>;
/**
 * Recharge Wallet
 */
export declare function rechargeWallet(walletId: string, rechargeWalletRequest: RechargeWalletRequest, opts?: Oazapfts.RequestOpts): Promise<RechargeWalletResponse>;
/**
 * Create Stripe Checkout Session for Wallet Recharge
 */
export declare function createRechargeCheckout(walletId: string, createRechargeCheckoutRequest: CreateRechargeCheckoutRequest, opts?: Oazapfts.RequestOpts): Promise<RechargeCheckoutResponse>;
/**
 * Handle Lago Webhook
 */
export declare function handleLagoWebhook(lagoWebhookPayload: LagoWebhookPayload, opts?: Oazapfts.RequestOpts): Promise<WebhookResponse>;
/**
 * Handle Stripe Webhook
 */
export declare function handleStripeWebhook(body: object, opts?: Oazapfts.RequestOpts): Promise<{
    success?: boolean;
    message?: string;
    wallet_id?: string;
    amount?: number;
    transaction_id?: string;
    session_id?: string;
}>;
