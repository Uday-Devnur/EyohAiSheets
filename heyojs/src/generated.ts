/**
 * Dwarpaal API
 * 1.0.0
 * DO NOT MODIFY - This file has been generated using oazapfts.
 * See https://www.npmjs.com/package/oazapfts
 */
import * as Oazapfts from "@oazapfts/runtime";
import * as QS from "@oazapfts/runtime/query";
export const defaults: Oazapfts.Defaults<Oazapfts.CustomHeaders> = {
    headers: {},
    baseUrl: "https://api.dheyo.ai",
};
const oazapfts = Oazapfts.runtime(defaults);
export const servers = {
    productionServer: "https://api.dheyo.ai",
    localDevelopmentServer: "http://localhost:3000"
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
export function getV1AuthGoogle(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchText("/v1/auth/google", {
        ...opts
    }));
}
/**
 * Google OAuth2 Callback
 */
export function postV1AuthGoogleCallback(body: {
    /** The authorization code received from Google */
    code: string;
}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: AuthResponse;
    } | {
        status: 400;
    } | {
        status: 500;
    }>("/v1/auth/google/callback", oazapfts.json({
        ...opts,
        method: "POST",
        body
    })));
}
/**
 * Get Current User
 */
export function getV1AuthMe(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: User;
    } | {
        status: 401;
    } | {
        status: 404;
    } | {
        status: 500;
    }>("/v1/auth/me", {
        ...opts
    }));
}
/**
 * Get Account Status
 */
export function getV1UsersAccountStatus(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: AccountStatus;
    } | {
        status: 401;
    }>("/v1/users/account_status", {
        ...opts
    }));
}
/**
 * Get User Plan Usage
 */
export function getUserUsage(userId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: UserUsageResponse;
    } | {
        status: 401;
    } | {
        status: 500;
    }>(`/v1/users/${encodeURIComponent(userId)}/usage`, {
        ...opts
    }));
}
/**
 * Get User Plan Usage (Admin)
 */
export function getAdminUserUsage(userId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: UserUsageResponse;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/admin/users/${encodeURIComponent(userId)}/usage`, {
        ...opts
    }));
}
/**
 * Set User Limits
 */
export function setUserLimits(userLimitsRequest: UserLimitsRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: SetUserLimitsResponse;
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/admin/user-limits", oazapfts.json({
        ...opts,
        method: "POST",
        body: userLimitsRequest
    })));
}
/**
 * List User Limit History
 */
export function getUserLimits(userId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: UserLimitsResponse;
    } | {
        status: 401;
    } | {
        status: 500;
    }>(`/v1/admin/user-limits/${encodeURIComponent(userId)}`, {
        ...opts
    }));
}
/**
 * Create API Key
 */
export function postV1ApiKeys(createApiKeyRequest: CreateApiKeyRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: ApiKey;
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/api-keys", oazapfts.json({
        ...opts,
        method: "POST",
        body: createApiKeyRequest
    })));
}
/**
 * List API Keys
 */
export function getV1ApiKeys(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: ApiKey[];
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/api-keys", {
        ...opts
    }));
}
/**
 * Delete API Key
 */
export function deleteV1ApiKeysById(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/api-keys/${encodeURIComponent(id)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Explore Generations For labels
 */
export function getV1LabelsGenerations(labelId: string, { page, limit, $type, sort }: {
    page?: number;
    limit?: number;
    $type?: string;
    sort?: "newest" | "popular" | "trending";
} = {}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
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
        };
    } | {
        status: 400;
    } | {
        status: 500;
    }>(`/v1/labels/generations${QS.query(QS.explode({
        label_id: labelId,
        page,
        limit,
        "type": $type,
        sort
    }))}`, {
        ...opts
    }));
}
/**
 * Like a Generation
 */
export function postV1GenerationsByIdLike(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            message?: string;
            generation_id?: string;
        };
    } | {
        status: 401;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/generations/${encodeURIComponent(id)}/like`, {
        ...opts,
        method: "POST"
    }));
}
/**
 * Unlike a Generation
 */
export function deleteV1GenerationsByIdLike(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            message?: string;
            generation_id?: string;
        };
    } | {
        status: 401;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/generations/${encodeURIComponent(id)}/like`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Get Generation Like Count
 */
export function getV1GenerationsByIdLikesCount(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            generation_id?: string;
            like_count?: number;
        };
    } | {
        status: 401;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/generations/${encodeURIComponent(id)}/likes/count`, {
        ...opts
    }));
}
/**
 * List Liked Generations
 */
export function getV1UsersMeLikedGenerations({ limit, offset }: {
    limit?: number;
    offset?: number;
} = {}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: GenerationResponse[];
    } | {
        status: 401;
    } | {
        status: 500;
    }>(`/v1/users/me/liked-generations${QS.query(QS.explode({
        limit,
        offset
    }))}`, {
        ...opts
    }));
}
/**
 * Create Unified Generation (v2)
 */
export function postV1Generations(generationV2Request: GenerationV2Request, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 201;
        data: GenerationV2Response;
    } | {
        status: 400;
        data: {
            /** Error message describing the validation failure */
            error?: string;
        };
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 500;
    }>("/v1/generations", oazapfts.json({
        ...opts,
        method: "POST",
        body: generationV2Request
    })));
}
/**
 * List User Generations (v2)
 */
export function getV1Generations({ status, $type, limit, offset, sortBy, search }: {
    status?: "pending" | "processing" | "completed" | "failed";
    $type?: string;
    limit?: number;
    offset?: number;
    sortBy?: "newest" | "oldest" | "views" | "likes";
    search?: string;
} = {}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: GenerationsListResponse;
    } | {
        status: 401;
    } | {
        status: 500;
    }>(`/v1/generations${QS.query(QS.explode({
        status,
        type_: $type,
        limit,
        offset,
        sort_by: sortBy,
        search
    }))}`, {
        ...opts
    }));
}
/**
 * Get Generation (v2)
 */
export function getV1GenerationsById(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: GenerationResponse;
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/generations/${encodeURIComponent(id)}`, {
        ...opts
    }));
}
/**
 * Delete Generation
 */
export function deleteV1GenerationsById(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            message?: string;
            generation_id?: string;
        };
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/generations/${encodeURIComponent(id)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Get Public Generation
 */
export function getV1GenerationsByIdPublic(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: GenerationResponse;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/generations/${encodeURIComponent(id)}/public`, {
        ...opts
    }));
}
/**
 * Edit an existing image generation
 */
export function editImageGeneration(body: {
    /** Type of the generation (should be "image-edited"). */
    generation_type: "image-edited";
    /** List of upload UUIDs associated with the edit. */
    upload_ids: string[];
    /** The ID of the original generation being edited. */
    original_generation_id: string;
    /** The sequence ID associated with this generation. */
    sequence_id: string;
}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            /** The ID of the new edited generation. */
            id?: string;
            status?: string;
        };
    } | {
        status: 400;
        data: ErrorResponse;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 409;
        data: ErrorResponse;
    } | {
        status: 429;
        data: ErrorResponse;
    } | {
        status: 500;
    }>("/v1/generations/edit_image", oazapfts.json({
        ...opts,
        method: "POST",
        body
    })));
}
/**
 * Get all edited generations for a specific generation and sequence
 */
export function getAllEditedGenerations(generationId: string, sequenceId: string, authorization: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: EditedImageResponse[];
    } | {
        status: 400;
        data: ErrorResponse;
    } | {
        status: 401;
        data: ErrorResponse;
    } | {
        status: 403;
        data: ErrorResponse;
    } | {
        status: 404;
        data: ErrorResponse;
    } | {
        status: 500;
        data: ErrorResponse;
    }>(`/v1/generations/edit_image/${encodeURIComponent(generationId)}/${encodeURIComponent(sequenceId)}`, {
        ...opts,
        headers: oazapfts.mergeHeaders(opts?.headers, {
            Authorization: authorization
        })
    }));
}
/**
 * List Models
 */
export function getV1Models({ provider, modelType, isActive, name, limit, offset }: {
    provider?: string;
    modelType?: string;
    isActive?: boolean;
    name?: string;
    limit?: number;
    offset?: number;
} = {}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            models?: ModelResponse[];
            /** Total number of models matching the filter */
            total?: number;
        };
    } | {
        status: 401;
    } | {
        status: 500;
    }>(`/v1/models${QS.query(QS.explode({
        provider,
        model_type: modelType,
        is_active: isActive,
        name,
        limit,
        offset
    }))}`, {
        ...opts
    }));
}
/**
 * Get Model by ID
 */
export function getV1ModelsById(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: ModelResponse;
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/models/${encodeURIComponent(id)}`, {
        ...opts
    }));
}
/**
 * List Finetunable Base Models
 */
export function getV1FinetuningBaseModels(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: ModelListResponse;
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/finetuning/base-models", {
        ...opts
    }));
}
/**
 * Upload Files
 */
export function postV1Files(body: {
    /** Files to upload (max 10) */
    file?: Blob[];
}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: UploadResponse;
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 413;
    } | {
        status: 500;
    }>("/v1/files", oazapfts.multipart({
        ...opts,
        method: "POST",
        body
    })));
}
/**
 * Get User Files
 */
export function getV1Files(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: FileListResponse;
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/files", {
        ...opts
    }));
}
/**
 * Delete User File
 */
export function deleteV1FilesByFileId(fileId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/files/${encodeURIComponent(fileId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Check File Existence
 */
export function getV1FilesByFileHash(fileHash: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            exists?: boolean;
            message?: string;
        };
    } | {
        status: 400;
        data: ErrorResponse;
    } | {
        status: 401;
        data: ErrorResponse;
    } | {
        status: 403;
        data: ErrorResponse;
    } | {
        status: 500;
        data: ErrorResponse;
    } | {
        status: 503;
        data: ErrorResponse;
    }>(`/v1/files/hash/${encodeURIComponent(fileHash)}`, {
        ...opts
    }));
}
/**
 * Create Dataset
 */
export function postV1Datasets(createDatasetMasterRequest: CreateDatasetMasterRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 201;
        data: DatasetMasterResponse;
    } | {
        status: 400;
        data: {
            error?: string;
        };
    } | {
        status: 401;
    } | {
        status: 409;
        data: {
            error?: string;
        };
    } | {
        status: 500;
    }>("/v1/datasets", oazapfts.json({
        ...opts,
        method: "POST",
        body: createDatasetMasterRequest
    })));
}
/**
 * List Datasets
 */
export function getV1Datasets({ limit, offset }: {
    limit?: number;
    offset?: number;
} = {}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: DatasetsMasterListResponse;
    } | {
        status: 401;
    } | {
        status: 500;
    }>(`/v1/datasets${QS.query(QS.explode({
        limit,
        offset
    }))}`, {
        ...opts
    }));
}
/**
 * Get Dataset
 */
export function getV1DatasetsByDatasetId(datasetId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: DatasetMasterResponse;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/datasets/${encodeURIComponent(datasetId)}`, {
        ...opts
    }));
}
/**
 * Update Dataset
 */
export function patchV1DatasetsByDatasetId(datasetId: string, updateDatasetMasterRequest: UpdateDatasetMasterRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: DatasetMasterResponse;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/datasets/${encodeURIComponent(datasetId)}`, oazapfts.json({
        ...opts,
        method: "PATCH",
        body: updateDatasetMasterRequest
    })));
}
/**
 * Delete Dataset
 */
export function deleteV1DatasetsByDatasetId(datasetId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            message?: string;
            dataset?: DatasetMasterResponse;
        };
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/datasets/${encodeURIComponent(datasetId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Create Dataset Record
 */
export function postV1DatasetsRecords(datasetId: string, createDatasetRecordRequest: CreateDatasetRecordRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 201;
        data: DatasetResponse;
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/datasets/${encodeURIComponent(datasetId)}/records`, oazapfts.json({
        ...opts,
        method: "POST",
        body: createDatasetRecordRequest
    })));
}
/**
 * List Dataset Records
 */
export function getV1DatasetsRecords(datasetId: string, { limit, offset }: {
    limit?: number;
    offset?: number;
} = {}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            datasets?: DatasetResponse[];
            total?: number;
        };
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/datasets/${encodeURIComponent(datasetId)}/records${QS.query(QS.explode({
        limit,
        offset
    }))}`, {
        ...opts
    }));
}
/**
 * Update Dataset Record
 */
export function patchV1DatasetsRecordsById(datasetId: string, recordId: string, updateDatasetRecordRequest: UpdateDatasetRecordRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: DatasetResponse;
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/datasets/${encodeURIComponent(datasetId)}/records/${encodeURIComponent(recordId)}`, oazapfts.json({
        ...opts,
        method: "PATCH",
        body: updateDatasetRecordRequest
    })));
}
/**
 * Delete Dataset Record
 */
export function deleteV1DatasetsRecordsById(datasetId: string, recordId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            message?: string;
            record?: DatasetResponse;
        };
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/datasets/${encodeURIComponent(datasetId)}/records/${encodeURIComponent(recordId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * List Sequences
 */
export function getV1Sequences(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: Sequence[];
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/sequences", {
        ...opts
    }));
}
/**
 * Create Sequence
 */
export function postV1Sequences(createSequenceRequest: CreateSequenceRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: Sequence;
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/sequences", oazapfts.json({
        ...opts,
        method: "POST",
        body: createSequenceRequest
    })));
}
/**
 * Get Sequence
 */
export function getV1SequencesBySequenceId(sequenceId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: SequenceWithGenerations;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/sequences/${encodeURIComponent(sequenceId)}`, {
        ...opts
    }));
}
/**
 * Update Sequence
 */
export function patchV1SequencesBySequenceId(sequenceId: string, updateSequenceRequest: UpdateSequenceRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: Sequence;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/sequences/${encodeURIComponent(sequenceId)}`, oazapfts.json({
        ...opts,
        method: "PATCH",
        body: updateSequenceRequest
    })));
}
/**
 * Delete Sequence
 */
export function deleteV1SequencesBySequenceId(sequenceId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            message?: string;
            sequence_id?: string;
        };
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/sequences/${encodeURIComponent(sequenceId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * List Datasets by Sequence
 */
export function getV1SequencesBySequenceIdDatasets(sequenceId: string, { limit, offset }: {
    limit?: number;
    offset?: number;
} = {}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: DatasetsMasterListResponse;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/sequences/${encodeURIComponent(sequenceId)}/datasets${QS.query(QS.explode({
        limit,
        offset
    }))}`, {
        ...opts
    }));
}
/**
 * Add Generations to Sequence
 */
export function postV1SequencesBySequenceIdGenerations(sequenceId: string, addGenerationsRequest: AddGenerationsRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            message?: string;
            sequence_id?: string;
            generation_ids?: string[];
        };
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/sequences/${encodeURIComponent(sequenceId)}/generations`, oazapfts.json({
        ...opts,
        method: "POST",
        body: addGenerationsRequest
    })));
}
/**
 * Remove Generation from Sequence
 */
export function deleteV1SequencesBySequenceIdGenerationsAndGenerationId(sequenceId: string, generationId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            message?: string;
            sequence_id?: string;
            generation_id?: string;
        };
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/sequences/${encodeURIComponent(sequenceId)}/generations/${encodeURIComponent(generationId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * List Playlists
 */
export function getV1Playlists(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: Playlist[];
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/playlists", {
        ...opts
    }));
}
/**
 * Create Playlist
 */
export function postV1Playlists(createPlaylistRequest: CreatePlaylistRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 201;
        data: Playlist;
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/playlists", oazapfts.json({
        ...opts,
        method: "POST",
        body: createPlaylistRequest
    })));
}
/**
 * Get Playlist
 */
export function getV1PlaylistsByPlaylistId(playlistId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: PlaylistWithGenerations;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/playlists/${encodeURIComponent(playlistId)}`, {
        ...opts
    }));
}
/**
 * Update Playlist
 */
export function patchV1PlaylistsByPlaylistId(playlistId: string, updatePlaylistRequest: UpdatePlaylistRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: Playlist;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/playlists/${encodeURIComponent(playlistId)}`, oazapfts.json({
        ...opts,
        method: "PATCH",
        body: updatePlaylistRequest
    })));
}
/**
 * Delete Playlist
 */
export function deleteV1PlaylistsByPlaylistId(playlistId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/playlists/${encodeURIComponent(playlistId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Add Generations to Playlist
 */
export function postV1PlaylistsByPlaylistIdGenerations(playlistId: string, addGenerationsToPlaylistRequest: AddGenerationsToPlaylistRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            message?: string;
        };
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/playlists/${encodeURIComponent(playlistId)}/generations`, oazapfts.json({
        ...opts,
        method: "POST",
        body: addGenerationsToPlaylistRequest
    })));
}
/**
 * Remove Generation from Playlist
 */
export function deleteV1PlaylistsByPlaylistIdGenerationsAndGenerationId(playlistId: string, generationId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            message?: string;
        };
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/playlists/${encodeURIComponent(playlistId)}/generations/${encodeURIComponent(generationId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Get Shared Playlist
 */
export function getV1PlaylistsSharedByShareToken(shareToken: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: PlaylistWithGenerations;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/playlists/shared/${encodeURIComponent(shareToken)}`, {
        ...opts
    }));
}
/**
 * Proxy S3 Media
 */
export function getV1ProxyMediaByS3Path(s3Path: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: Blob;
    } | {
        status: 400;
        data: {
            error?: string;
        };
    } | {
        status: 404;
        data: {
            error?: string;
        };
    } | {
        status: 502;
        data: {
            error?: string;
        };
    }>(`/v1/proxy/${encodeURIComponent(s3Path)}`, {
        ...opts
    }));
}
/**
 * Get All Users
 */
export function getV1AdminUsers(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: User[];
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 500;
    }>("/v1/admin/users", {
        ...opts
    }));
}
/**
 * Change User Generation Permission
 */
export function postV1AdminChangeGenerationPermission(changeUserGenerationPermission: ChangeUserGenerationPermission, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            message?: string;
        };
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>("/v1/admin/changegenpermission", oazapfts.json({
        ...opts,
        method: "POST",
        body: changeUserGenerationPermission
    })));
}
/**
 * Change User Account Activation Status
 */
export function postV1AdminUsersActivationStatus(changeUserActivation: ChangeUserActivation, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: string;
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>("/v1/admin/users/activation_status", oazapfts.json({
        ...opts,
        method: "POST",
        body: changeUserActivation
    })));
}
/**
 * Soft Delete a User
 */
export function deleteV1AdminUserById(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/admin/users/delete/${encodeURIComponent(id)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Change User Role
 */
export function postV1AdminChangeUserRole(changeAdminRole: ChangeAdminRole, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: User;
    } | {
        status: 400;
        data: string;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 500;
    }>("/v1/admin/changerole", oazapfts.json({
        ...opts,
        method: "POST",
        body: changeAdminRole
    })));
}
/**
 * Get User Role
 */
export function getV1AdminUserRoleById(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: string;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 500;
        data: string;
    }>(`/v1/admin/getuserrole/${encodeURIComponent(id)}`, {
        ...opts
    }));
}
/**
 * Finetuning queue metrics
 */
export function getV1AdminQueuesFinetuningMetrics({ window }: {
    window?: "1h" | "24h" | "7d" | "all";
} = {}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            queue_length?: number;
            status_queue_length?: number;
            oldest_pending_created_at?: string | null;
            newest_pending_created_at?: string | null;
        };
    } | {
        status: 401;
    }>(`/v1/admin/queues/finetuning/metrics${QS.query(QS.explode({
        window
    }))}`, {
        ...opts
    }));
}
/**
 * Peek finetuning queue head (non-destructive)
 */
export function getV1AdminQueuesFinetuningPeek({ limit }: {
    limit?: number;
} = {}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            pending?: {
                finetuning_id?: string;
                created_at?: string;
                steps?: number | null;
                datasets_count?: number;
                records_count?: number;
                triggers?: string[][];
            }[];
        };
    } | {
        status: 401;
    }>(`/v1/admin/queues/finetuning/peek${QS.query(QS.explode({
        limit
    }))}`, {
        ...opts
    }));
}
/**
 * List finetuning jobs (admin)
 */
export function getV1AdminFinetuningJobs({ mode, status, userId, sequenceId, window, limit, offset }: {
    mode?: "finetuning" | "finetuning_status";
    status?: string;
    userId?: string;
    sequenceId?: string;
    window?: "1h" | "24h" | "7d" | "all";
    limit?: number;
    offset?: number;
} = {}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            jobs?: AdminFinetuningJob[];
            total?: number;
            limit?: number;
            offset?: number;
        };
    } | {
        status: 401;
    }>(`/v1/admin/finetuning/jobs${QS.query(QS.explode({
        mode,
        status,
        user_id: userId,
        sequence_id: sequenceId,
        window,
        limit,
        offset
    }))}`, {
        ...opts
    }));
}
/**
 * List latest finetuning statuses (admin)
 */
export function getV1AdminFinetuningStatusLatest({ status, userId, sequenceId, window, limit, offset }: {
    status?: string;
    userId?: string;
    sequenceId?: string;
    window?: "1h" | "24h" | "7d" | "all";
    limit?: number;
    offset?: number;
} = {}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            statuses?: AdminLatestFinetuningStatus[];
            total?: number;
            limit?: number;
            offset?: number;
        };
    } | {
        status: 401;
    }>(`/v1/admin/finetuning-status/latest${QS.query(QS.explode({
        status,
        user_id: userId,
        sequence_id: sequenceId,
        window,
        limit,
        offset
    }))}`, {
        ...opts
    }));
}
/**
 * Finetuning timeline (admin)
 */
export function getV1AdminFinetuningTimeline(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            statuses?: FinetuningStatus[];
        };
    } | {
        status: 401;
    } | {
        status: 404;
    }>(`/v1/admin/finetuning/${encodeURIComponent(id)}/timeline`, {
        ...opts
    }));
}
/**
 * Finetuning drilldown tree (admin)
 */
export function getV1AdminFinetuningTree(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: FinetuningTree;
    } | {
        status: 401;
    } | {
        status: 404;
    }>(`/v1/admin/finetuning/${encodeURIComponent(id)}/tree`, {
        ...opts
    }));
}
/**
 * List All Generations
 */
export function getV1AdminGenerations({ limit, offset, sortBy, status, $type, loraId, search }: {
    limit?: number;
    offset?: number;
    sortBy?: "newest" | "oldest" | "views" | "likes";
    status?: string;
    $type?: string;
    loraId?: string;
    search?: string;
} = {}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: GenerationsListResponse;
    } | {
        status: 400;
        data: string;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 500;
        data: string;
    }>(`/v1/admin/generations${QS.query(QS.explode({
        limit,
        offset,
        sort_by: sortBy,
        status,
        "type": $type,
        lora_id: loraId,
        search
    }))}`, {
        ...opts
    }));
}
/**
 * Create Generation (admin)
 */
export function postV1AdminGenerations(generationV2Request: GenerationV2Request, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 201;
        data: GenerationV2Response;
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 500;
    }>("/v1/admin/generations", oazapfts.json({
        ...opts,
        method: "POST",
        body: generationV2Request
    })));
}
/**
 * Assign a label to a playlist
 */
export function postV1AdminPlaylistsAssignlabel(newPlaylistExplore: NewPlaylistExplore, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 201;
        data: NewPlaylistExplore;
    } | {
        status: 500;
        data: string;
    }>("/v1/admin/playlists/assignlabel", oazapfts.json({
        ...opts,
        method: "POST",
        body: newPlaylistExplore
    })));
}
/**
 * Get generation logs
 */
export function getV1AdminGenerationLogs(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            logs?: {
                [key: string]: any;
            }[];
        };
    } | {
        status: 401;
        data: string;
    } | {
        status: 500;
        data: string;
    }>(`/v1/admin/generations/log/${encodeURIComponent(id)}`, {
        ...opts
    }));
}
/**
 * Get all playlists (admin)
 */
export function getV1AdminPlaylists(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: Playlist[];
    } | {
        status: 500;
    }>("/v1/admin/playlists", {
        ...opts
    }));
}
/**
 * Create a new playlist (admin)
 */
export function postV1AdminPlaylists(createPlaylistRequest: CreatePlaylistRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 201;
        data: Playlist;
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/admin/playlists", oazapfts.json({
        ...opts,
        method: "POST",
        body: createPlaylistRequest
    })));
}
/**
 * Add generations to a playlist (admin)
 */
export function postV1AdminPlaylistsByPlaylistIdGenerations(playlistId: string, addGenerationsRequest: AddGenerationsRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            message?: string;
        };
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 404;
    } | {
        status: 409;
    } | {
        status: 500;
    }>(`/v1/admin/playlists/${encodeURIComponent(playlistId)}/generations`, oazapfts.json({
        ...opts,
        method: "POST",
        body: addGenerationsRequest
    })));
}
/**
 * Get Playlist
 */
export function getV1AdminPlaylist(playlistId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/admin/playlists/${encodeURIComponent(playlistId)}`, {
        ...opts
    }));
}
/**
 * Update Playlist
 */
export function updateV1AdminPlaylist(playlistId: string, updatePlaylistRequest: UpdatePlaylistRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/admin/playlists/${encodeURIComponent(playlistId)}`, oazapfts.json({
        ...opts,
        method: "PATCH",
        body: updatePlaylistRequest
    })));
}
/**
 * Delete Playlist
 */
export function deleteV1AdminPlaylistsByPlaylistId(playlistId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/admin/playlists/${encodeURIComponent(playlistId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * List Models
 */
export function getV1AdminModels({ provider, modelType, isActive, name, limit, offset }: {
    provider?: string;
    modelType?: string;
    isActive?: boolean;
    name?: string;
    limit?: number;
    offset?: number;
} = {}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: ModelListResponse;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 500;
    }>(`/v1/admin/models${QS.query(QS.explode({
        provider,
        model_type: modelType,
        is_active: isActive,
        name,
        limit,
        offset
    }))}`, {
        ...opts
    }));
}
/**
 * Enable Model
 */
export function postV1AdminModelsByIdEnable(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: PlaylistWithGenerations;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/admin/models/${encodeURIComponent(id)}/enable`, {
        ...opts,
        method: "POST"
    }));
}
/**
 * Disable Model
 */
export function postV1AdminModelsByIdDisable(id: string, updatePlaylistRequest: UpdatePlaylistRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: Playlist;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/admin/models/${encodeURIComponent(id)}/disable`, oazapfts.json({
        ...opts,
        method: "POST",
        body: updatePlaylistRequest
    })));
}
/**
 * List LoRA Models (admin)
 */
export function getV1AdminLoraModels({ isPublic, baseModelId, userId, search, limit, offset }: {
    isPublic?: boolean;
    baseModelId?: string;
    userId?: string;
    search?: string;
    limit?: number;
    offset?: number;
} = {}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            lora_models?: (LoraModelResponse & {
                user_name?: string | null;
            })[];
            total?: number;
        };
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 500;
    }>(`/v1/admin/lora-models${QS.query(QS.explode({
        is_public: isPublic,
        base_model_id: baseModelId,
        user_id: userId,
        search,
        limit,
        offset
    }))}`, {
        ...opts
    }));
}
/**
 * Get LoRA Model (admin)
 */
export function getV1AdminLoraModelById(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: LoraModelResponse & {
            user_name?: string | null;
        };
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/admin/lora-models/${encodeURIComponent(id)}`, {
        ...opts
    }));
}
/**
 * Get all labels
 */
export function getV1Labels(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: Label[];
    } | {
        status: 500;
    }>("/v1/labels", {
        ...opts
    }));
}
/**
 * Create Prompt Enhancement Generation
 */
export function postV1PromptEnhancer(generationV2Request: GenerationV2Request, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: GenerationV2Response;
    } | {
        status: 400;
        data: {
            /** Error message describing the validation failure */
            error?: string;
        };
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 409;
        data: ErrorResponse;
    } | {
        status: 429;
        data: ErrorResponse;
    } | {
        status: 500;
    }>("/v1/generations/prompt_enhancer", oazapfts.json({
        ...opts,
        method: "POST",
        body: generationV2Request
    })));
}
/**
 * Create Captioning Generation
 */
export function postV1Captioning(generationV2Request: GenerationV2Request, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: GenerationV2Response;
    } | {
        status: 400;
        data: {
            /** Error message describing the validation failure */
            error?: string;
        };
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 409;
        data: ErrorResponse;
    } | {
        status: 429;
        data: ErrorResponse;
    } | {
        status: 500;
    }>("/v1/generations/captioning", oazapfts.json({
        ...opts,
        method: "POST",
        body: generationV2Request
    })));
}
/**
 * Create Human Generation
 */
export function postV1HumanGeneration(generationV2Request: GenerationV2Request, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: GenerationV2Response;
    } | {
        status: 400;
        data: ErrorResponse;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 409;
        data: ErrorResponse;
    } | {
        status: 429;
        data: ErrorResponse;
    } | {
        status: 500;
    }>("/v1/generations/human", oazapfts.json({
        ...opts,
        method: "POST",
        body: generationV2Request
    })));
}
/**
 * Assign a label to a playlist
 */
export function assignPlaylistLabelPost(createLabelRequest: CreateLabelRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchText("/v1/labels/playlist", oazapfts.json({
        ...opts,
        method: "POST",
        body: createLabelRequest
    })));
}
/**
 * Force assign a label to a playlist
 */
export function assignPlaylistLabelPut(createLabelRequest: CreateLabelRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
    } | {
        status: 403;
    } | {
        status: 500;
        data: string;
    }>("/v1/labels/playlist", oazapfts.json({
        ...opts,
        method: "PUT",
        body: createLabelRequest
    })));
}
/**
 * Trigger Finetuning
 */
export function triggerFinetuning(triggerFinetuningRequest: TriggerFinetuningRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: TriggerFinetuningResponse;
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 409;
        data: ErrorResponse;
    } | {
        status: 429;
        data: ErrorResponse;
    } | {
        status: 500;
    }>("/v1/finetuning", oazapfts.json({
        ...opts,
        method: "POST",
        body: triggerFinetuningRequest
    })));
}
/**
 * List Finetuning Jobs
 */
export function listFinetunings(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: FinetuningsListResponse;
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/finetuning", {
        ...opts
    }));
}
/**
 * Get Finetuning Job
 */
export function getFinetuning(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: FinetuningDetailedResponse;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/finetuning/${encodeURIComponent(id)}`, {
        ...opts
    }));
}
/**
 * List statuses for a finetuning job
 */
export function getFinetuningStatuses(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            statuses?: FinetuningStatus[];
        };
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/finetuning/${encodeURIComponent(id)}/status`, {
        ...opts
    }));
}
/**
 * List finetuning jobs for a sequence
 */
export function listFinetuningsBySequence(sequenceId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            finetunings?: FinetuningDetailedResponse[];
            total?: number;
        };
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/sequences/${encodeURIComponent(sequenceId)}/finetunings`, {
        ...opts
    }));
}
/**
 * Trigger Finetuning V2 (Easy Finetuning)
 */
export function triggerFinetuningV2(finetuningRequestV2: FinetuningRequestV2, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 202;
        data: {
            /** ID of the created finetuning job */
            finetuning_id?: string;
        };
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>("/v1/easy_finetuning", oazapfts.json({
        ...opts,
        method: "POST",
        body: finetuningRequestV2
    })));
}
/**
 * List LoRA Models
 */
export function listLoraModels({ isPublic, baseModelId, limit, offset }: {
    isPublic?: boolean;
    baseModelId?: string;
    limit?: number;
    offset?: number;
} = {}, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: LoraModelsListResponseSequence;
    } | {
        status: 401;
    } | {
        status: 500;
    }>(`/v1/lora-models${QS.query(QS.explode({
        is_public: isPublic,
        base_model_id: baseModelId,
        limit,
        offset
    }))}`, {
        ...opts
    }));
}
/**
 * Update a LoRA Model display name
 */
export function postV1LoraModels(updateLoraModelRequest: UpdateLoraModelRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: UpdateLoraModelResponse;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>("/v1/lora-models", oazapfts.json({
        ...opts,
        method: "POST",
        body: updateLoraModelRequest
    })));
}
/**
 * Get LoRA Model
 */
export function getLoraModel(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: LoraModelResponse;
    } | {
        status: 401;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/lora-models/${encodeURIComponent(id)}`, {
        ...opts
    }));
}
/**
 * Toggle LoRA model visibility
 */
export function toggleLoraModelVisibility(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            message?: string;
            lora_model_id?: string;
            is_public?: boolean;
        };
    } | {
        status: 401;
        data: {
            error?: string;
        };
    } | {
        status: 403;
        data: {
            error?: string;
        };
    } | {
        status: 404;
        data: {
            error?: string;
        };
    } | {
        status: 500;
        data: {
            error?: string;
        };
    }>(`/v1/lora-models/${encodeURIComponent(id)}`, {
        ...opts,
        method: "PATCH"
    }));
}
/**
 * Soft delete a LoRA model
 */
export function deleteLoraModel(id: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            message?: string;
            lora_model_id?: string;
            is_deleted?: boolean;
            updated_at?: string;
        };
    } | {
        status: 401;
        data: {
            error?: string;
        };
    } | {
        status: 403;
        data: {
            error?: string;
        };
    } | {
        status: 404;
        data: {
            error?: string;
        };
    } | {
        status: 500;
        data: {
            error?: string;
        };
    }>(`/v1/lora-models/${encodeURIComponent(id)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Create Subscription
 */
export function createSubscription(createSubscriptionRequest: CreateSubscriptionRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: CreateSubscriptionResponse;
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/subscriptions", oazapfts.json({
        ...opts,
        method: "POST",
        body: createSubscriptionRequest
    })));
}
/**
 * List Subscriptions
 */
export function listSubscriptions(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: ListSubscriptionsResponse;
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/subscriptions", {
        ...opts
    }));
}
/**
 * Get Subscription
 */
export function getSubscription(subscriptionId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: SubscriptionInfo;
    } | {
        status: 401;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/subscriptions/${encodeURIComponent(subscriptionId)}`, {
        ...opts
    }));
}
/**
 * Cancel Subscription
 */
export function cancelSubscription(subscriptionId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/subscriptions/${encodeURIComponent(subscriptionId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Create Wallet
 */
export function createWallet(createWalletRequest: CreateWalletRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: CreateWalletResponse;
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/wallets", oazapfts.json({
        ...opts,
        method: "POST",
        body: createWalletRequest
    })));
}
/**
 * List Wallets
 */
export function listWallets(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: ListWalletsResponse;
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/wallets", {
        ...opts
    }));
}
/**
 * Get Wallet
 */
export function getWallet(walletId: string, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: WalletInfo;
    } | {
        status: 401;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/wallets/${encodeURIComponent(walletId)}`, {
        ...opts
    }));
}
/**
 * Update Wallet Credits
 */
export function updateWalletCredits(walletId: string, updateWalletCreditsRequest: UpdateWalletCreditsRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: WalletInfo;
    } | {
        status: 401;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/wallets/${encodeURIComponent(walletId)}/credits`, oazapfts.json({
        ...opts,
        method: "PATCH",
        body: updateWalletCreditsRequest
    })));
}
/**
 * Generate Checkout URL
 */
export function generateCheckoutUrl(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: CheckoutUrlResponse;
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/wallets/recharge/checkout-url", {
        ...opts,
        method: "POST"
    }));
}
/**
 * Get Wallet Recharge Status
 */
export function getWalletRechargeStatus(opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: WalletRechargeResponse;
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/wallets/recharge/status", {
        ...opts
    }));
}
/**
 * Recharge Wallet
 */
export function rechargeWallet(walletId: string, rechargeWalletRequest: RechargeWalletRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: RechargeWalletResponse;
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/wallets/${encodeURIComponent(walletId)}/recharge`, oazapfts.json({
        ...opts,
        method: "POST",
        body: rechargeWalletRequest
    })));
}
/**
 * Create Stripe Checkout Session for Wallet Recharge
 */
export function createRechargeCheckout(walletId: string, createRechargeCheckoutRequest: CreateRechargeCheckoutRequest, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: RechargeCheckoutResponse;
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 403;
    } | {
        status: 404;
    } | {
        status: 500;
    }>(`/v1/wallets/${encodeURIComponent(walletId)}/recharge/checkout`, oazapfts.json({
        ...opts,
        method: "POST",
        body: createRechargeCheckoutRequest
    })));
}
/**
 * Handle Lago Webhook
 */
export function handleLagoWebhook(lagoWebhookPayload: LagoWebhookPayload, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: WebhookResponse;
    } | {
        status: 400;
    } | {
        status: 500;
    }>("/v1/webhooks/lago", oazapfts.json({
        ...opts,
        method: "POST",
        body: lagoWebhookPayload
    })));
}
/**
 * Handle Stripe Webhook
 */
export function handleStripeWebhook(body: object, opts?: Oazapfts.RequestOpts) {
    return oazapfts.ok(oazapfts.fetchJson<{
        status: 200;
        data: {
            success?: boolean;
            message?: string;
            wallet_id?: string;
            amount?: number;
            transaction_id?: string;
            session_id?: string;
        };
    } | {
        status: 400;
    } | {
        status: 401;
    } | {
        status: 500;
    }>("/v1/webhooks/stripe", oazapfts.json({
        ...opts,
        method: "POST",
        body
    })));
}

