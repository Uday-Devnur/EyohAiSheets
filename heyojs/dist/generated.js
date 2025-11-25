/**
 * Dwarpaal API
 * 1.0.0
 * DO NOT MODIFY - This file has been generated using oazapfts.
 * See https://www.npmjs.com/package/oazapfts
 */
import * as Oazapfts from "@oazapfts/runtime";
import * as QS from "@oazapfts/runtime/query";
export const defaults = {
    headers: {},
    baseUrl: "https://api.dheyo.ai",
};
const oazapfts = Oazapfts.runtime(defaults);
export const servers = {
    productionServer: "https://api.dheyo.ai",
    localDevelopmentServer: "http://localhost:3000"
};
/**
 * Google OAuth2 Login
 */
export function getV1AuthGoogle(opts) {
    return oazapfts.ok(oazapfts.fetchText("/v1/auth/google", {
        ...opts
    }));
}
/**
 * Google OAuth2 Callback
 */
export function postV1AuthGoogleCallback(body, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/auth/google/callback", oazapfts.json({
        ...opts,
        method: "POST",
        body
    })));
}
/**
 * Get Current User
 */
export function getV1AuthMe(opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/auth/me", {
        ...opts
    }));
}
/**
 * Get Account Status
 */
export function getV1UsersAccountStatus(opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/users/account_status", {
        ...opts
    }));
}
/**
 * Get User Plan Usage
 */
export function getUserUsage(userId, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/users/${encodeURIComponent(userId)}/usage`, {
        ...opts
    }));
}
/**
 * Get User Plan Usage (Admin)
 */
export function getAdminUserUsage(userId, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/users/${encodeURIComponent(userId)}/usage`, {
        ...opts
    }));
}
/**
 * Set User Limits
 */
export function setUserLimits(userLimitsRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/admin/user-limits", oazapfts.json({
        ...opts,
        method: "POST",
        body: userLimitsRequest
    })));
}
/**
 * List User Limit History
 */
export function getUserLimits(userId, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/user-limits/${encodeURIComponent(userId)}`, {
        ...opts
    }));
}
/**
 * Create API Key
 */
export function postV1ApiKeys(createApiKeyRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/api-keys", oazapfts.json({
        ...opts,
        method: "POST",
        body: createApiKeyRequest
    })));
}
/**
 * List API Keys
 */
export function getV1ApiKeys(opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/api-keys", {
        ...opts
    }));
}
/**
 * Delete API Key
 */
export function deleteV1ApiKeysById(id, opts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/api-keys/${encodeURIComponent(id)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Explore Generations For labels
 */
export function getV1LabelsGenerations(labelId, { page, limit, $type, sort } = {}, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/labels/generations${QS.query(QS.explode({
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
export function postV1GenerationsByIdLike(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/generations/${encodeURIComponent(id)}/like`, {
        ...opts,
        method: "POST"
    }));
}
/**
 * Unlike a Generation
 */
export function deleteV1GenerationsByIdLike(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/generations/${encodeURIComponent(id)}/like`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Get Generation Like Count
 */
export function getV1GenerationsByIdLikesCount(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/generations/${encodeURIComponent(id)}/likes/count`, {
        ...opts
    }));
}
/**
 * List Liked Generations
 */
export function getV1UsersMeLikedGenerations({ limit, offset } = {}, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/users/me/liked-generations${QS.query(QS.explode({
        limit,
        offset
    }))}`, {
        ...opts
    }));
}
/**
 * Create Unified Generation (v2)
 */
export function postV1Generations(generationV2Request, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/generations", oazapfts.json({
        ...opts,
        method: "POST",
        body: generationV2Request
    })));
}
/**
 * List User Generations (v2)
 */
export function getV1Generations({ status, $type, limit, offset, sortBy, search } = {}, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/generations${QS.query(QS.explode({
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
export function getV1GenerationsById(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/generations/${encodeURIComponent(id)}`, {
        ...opts
    }));
}
/**
 * Delete Generation
 */
export function deleteV1GenerationsById(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/generations/${encodeURIComponent(id)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Get Public Generation
 */
export function getV1GenerationsByIdPublic(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/generations/${encodeURIComponent(id)}/public`, {
        ...opts
    }));
}
/**
 * Edit an existing image generation
 */
export function editImageGeneration(body, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/generations/edit_image", oazapfts.json({
        ...opts,
        method: "POST",
        body
    })));
}
/**
 * Get all edited generations for a specific generation and sequence
 */
export function getAllEditedGenerations(generationId, sequenceId, authorization, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/generations/edit_image/${encodeURIComponent(generationId)}/${encodeURIComponent(sequenceId)}`, {
        ...opts,
        headers: oazapfts.mergeHeaders(opts?.headers, {
            Authorization: authorization
        })
    }));
}
/**
 * List Models
 */
export function getV1Models({ provider, modelType, isActive, name, limit, offset } = {}, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/models${QS.query(QS.explode({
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
export function getV1ModelsById(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/models/${encodeURIComponent(id)}`, {
        ...opts
    }));
}
/**
 * List Finetunable Base Models
 */
export function getV1FinetuningBaseModels(opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/finetuning/base-models", {
        ...opts
    }));
}
/**
 * Upload Files
 */
export function postV1Files(body, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/files", oazapfts.multipart({
        ...opts,
        method: "POST",
        body
    })));
}
/**
 * Get User Files
 */
export function getV1Files(opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/files", {
        ...opts
    }));
}
/**
 * Delete User File
 */
export function deleteV1FilesByFileId(fileId, opts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/files/${encodeURIComponent(fileId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Check File Existence
 */
export function getV1FilesByFileHash(fileHash, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/files/hash/${encodeURIComponent(fileHash)}`, {
        ...opts
    }));
}
/**
 * Create Dataset
 */
export function postV1Datasets(createDatasetMasterRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/datasets", oazapfts.json({
        ...opts,
        method: "POST",
        body: createDatasetMasterRequest
    })));
}
/**
 * List Datasets
 */
export function getV1Datasets({ limit, offset } = {}, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/datasets${QS.query(QS.explode({
        limit,
        offset
    }))}`, {
        ...opts
    }));
}
/**
 * Get Dataset
 */
export function getV1DatasetsByDatasetId(datasetId, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/datasets/${encodeURIComponent(datasetId)}`, {
        ...opts
    }));
}
/**
 * Update Dataset
 */
export function patchV1DatasetsByDatasetId(datasetId, updateDatasetMasterRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/datasets/${encodeURIComponent(datasetId)}`, oazapfts.json({
        ...opts,
        method: "PATCH",
        body: updateDatasetMasterRequest
    })));
}
/**
 * Delete Dataset
 */
export function deleteV1DatasetsByDatasetId(datasetId, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/datasets/${encodeURIComponent(datasetId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Create Dataset Record
 */
export function postV1DatasetsRecords(datasetId, createDatasetRecordRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/datasets/${encodeURIComponent(datasetId)}/records`, oazapfts.json({
        ...opts,
        method: "POST",
        body: createDatasetRecordRequest
    })));
}
/**
 * List Dataset Records
 */
export function getV1DatasetsRecords(datasetId, { limit, offset } = {}, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/datasets/${encodeURIComponent(datasetId)}/records${QS.query(QS.explode({
        limit,
        offset
    }))}`, {
        ...opts
    }));
}
/**
 * Update Dataset Record
 */
export function patchV1DatasetsRecordsById(datasetId, recordId, updateDatasetRecordRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/datasets/${encodeURIComponent(datasetId)}/records/${encodeURIComponent(recordId)}`, oazapfts.json({
        ...opts,
        method: "PATCH",
        body: updateDatasetRecordRequest
    })));
}
/**
 * Delete Dataset Record
 */
export function deleteV1DatasetsRecordsById(datasetId, recordId, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/datasets/${encodeURIComponent(datasetId)}/records/${encodeURIComponent(recordId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * List Sequences
 */
export function getV1Sequences(opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/sequences", {
        ...opts
    }));
}
/**
 * Create Sequence
 */
export function postV1Sequences(createSequenceRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/sequences", oazapfts.json({
        ...opts,
        method: "POST",
        body: createSequenceRequest
    })));
}
/**
 * Get Sequence
 */
export function getV1SequencesBySequenceId(sequenceId, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/sequences/${encodeURIComponent(sequenceId)}`, {
        ...opts
    }));
}
/**
 * Update Sequence
 */
export function patchV1SequencesBySequenceId(sequenceId, updateSequenceRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/sequences/${encodeURIComponent(sequenceId)}`, oazapfts.json({
        ...opts,
        method: "PATCH",
        body: updateSequenceRequest
    })));
}
/**
 * Delete Sequence
 */
export function deleteV1SequencesBySequenceId(sequenceId, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/sequences/${encodeURIComponent(sequenceId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * List Datasets by Sequence
 */
export function getV1SequencesBySequenceIdDatasets(sequenceId, { limit, offset } = {}, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/sequences/${encodeURIComponent(sequenceId)}/datasets${QS.query(QS.explode({
        limit,
        offset
    }))}`, {
        ...opts
    }));
}
/**
 * Add Generations to Sequence
 */
export function postV1SequencesBySequenceIdGenerations(sequenceId, addGenerationsRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/sequences/${encodeURIComponent(sequenceId)}/generations`, oazapfts.json({
        ...opts,
        method: "POST",
        body: addGenerationsRequest
    })));
}
/**
 * Remove Generation from Sequence
 */
export function deleteV1SequencesBySequenceIdGenerationsAndGenerationId(sequenceId, generationId, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/sequences/${encodeURIComponent(sequenceId)}/generations/${encodeURIComponent(generationId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * List Playlists
 */
export function getV1Playlists(opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/playlists", {
        ...opts
    }));
}
/**
 * Create Playlist
 */
export function postV1Playlists(createPlaylistRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/playlists", oazapfts.json({
        ...opts,
        method: "POST",
        body: createPlaylistRequest
    })));
}
/**
 * Get Playlist
 */
export function getV1PlaylistsByPlaylistId(playlistId, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/playlists/${encodeURIComponent(playlistId)}`, {
        ...opts
    }));
}
/**
 * Update Playlist
 */
export function patchV1PlaylistsByPlaylistId(playlistId, updatePlaylistRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/playlists/${encodeURIComponent(playlistId)}`, oazapfts.json({
        ...opts,
        method: "PATCH",
        body: updatePlaylistRequest
    })));
}
/**
 * Delete Playlist
 */
export function deleteV1PlaylistsByPlaylistId(playlistId, opts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/playlists/${encodeURIComponent(playlistId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Add Generations to Playlist
 */
export function postV1PlaylistsByPlaylistIdGenerations(playlistId, addGenerationsToPlaylistRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/playlists/${encodeURIComponent(playlistId)}/generations`, oazapfts.json({
        ...opts,
        method: "POST",
        body: addGenerationsToPlaylistRequest
    })));
}
/**
 * Remove Generation from Playlist
 */
export function deleteV1PlaylistsByPlaylistIdGenerationsAndGenerationId(playlistId, generationId, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/playlists/${encodeURIComponent(playlistId)}/generations/${encodeURIComponent(generationId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Get Shared Playlist
 */
export function getV1PlaylistsSharedByShareToken(shareToken, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/playlists/shared/${encodeURIComponent(shareToken)}`, {
        ...opts
    }));
}
/**
 * Proxy S3 Media
 */
export function getV1ProxyMediaByS3Path(s3Path, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/proxy/${encodeURIComponent(s3Path)}`, {
        ...opts
    }));
}
/**
 * Get All Users
 */
export function getV1AdminUsers(opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/admin/users", {
        ...opts
    }));
}
/**
 * Change User Generation Permission
 */
export function postV1AdminChangeGenerationPermission(changeUserGenerationPermission, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/admin/changegenpermission", oazapfts.json({
        ...opts,
        method: "POST",
        body: changeUserGenerationPermission
    })));
}
/**
 * Change User Account Activation Status
 */
export function postV1AdminUsersActivationStatus(changeUserActivation, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/admin/users/activation_status", oazapfts.json({
        ...opts,
        method: "POST",
        body: changeUserActivation
    })));
}
/**
 * Soft Delete a User
 */
export function deleteV1AdminUserById(id, opts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/admin/users/delete/${encodeURIComponent(id)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Change User Role
 */
export function postV1AdminChangeUserRole(changeAdminRole, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/admin/changerole", oazapfts.json({
        ...opts,
        method: "POST",
        body: changeAdminRole
    })));
}
/**
 * Get User Role
 */
export function getV1AdminUserRoleById(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/getuserrole/${encodeURIComponent(id)}`, {
        ...opts
    }));
}
/**
 * Finetuning queue metrics
 */
export function getV1AdminQueuesFinetuningMetrics({ window } = {}, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/queues/finetuning/metrics${QS.query(QS.explode({
        window
    }))}`, {
        ...opts
    }));
}
/**
 * Peek finetuning queue head (non-destructive)
 */
export function getV1AdminQueuesFinetuningPeek({ limit } = {}, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/queues/finetuning/peek${QS.query(QS.explode({
        limit
    }))}`, {
        ...opts
    }));
}
/**
 * List finetuning jobs (admin)
 */
export function getV1AdminFinetuningJobs({ mode, status, userId, sequenceId, window, limit, offset } = {}, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/finetuning/jobs${QS.query(QS.explode({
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
export function getV1AdminFinetuningStatusLatest({ status, userId, sequenceId, window, limit, offset } = {}, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/finetuning-status/latest${QS.query(QS.explode({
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
export function getV1AdminFinetuningTimeline(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/finetuning/${encodeURIComponent(id)}/timeline`, {
        ...opts
    }));
}
/**
 * Finetuning drilldown tree (admin)
 */
export function getV1AdminFinetuningTree(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/finetuning/${encodeURIComponent(id)}/tree`, {
        ...opts
    }));
}
/**
 * List All Generations
 */
export function getV1AdminGenerations({ limit, offset, sortBy, status, $type, loraId, search } = {}, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/generations${QS.query(QS.explode({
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
export function postV1AdminGenerations(generationV2Request, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/admin/generations", oazapfts.json({
        ...opts,
        method: "POST",
        body: generationV2Request
    })));
}
/**
 * Assign a label to a playlist
 */
export function postV1AdminPlaylistsAssignlabel(newPlaylistExplore, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/admin/playlists/assignlabel", oazapfts.json({
        ...opts,
        method: "POST",
        body: newPlaylistExplore
    })));
}
/**
 * Get generation logs
 */
export function getV1AdminGenerationLogs(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/generations/log/${encodeURIComponent(id)}`, {
        ...opts
    }));
}
/**
 * Get all playlists (admin)
 */
export function getV1AdminPlaylists(opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/admin/playlists", {
        ...opts
    }));
}
/**
 * Create a new playlist (admin)
 */
export function postV1AdminPlaylists(createPlaylistRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/admin/playlists", oazapfts.json({
        ...opts,
        method: "POST",
        body: createPlaylistRequest
    })));
}
/**
 * Add generations to a playlist (admin)
 */
export function postV1AdminPlaylistsByPlaylistIdGenerations(playlistId, addGenerationsRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/playlists/${encodeURIComponent(playlistId)}/generations`, oazapfts.json({
        ...opts,
        method: "POST",
        body: addGenerationsRequest
    })));
}
/**
 * Get Playlist
 */
export function getV1AdminPlaylist(playlistId, opts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/admin/playlists/${encodeURIComponent(playlistId)}`, {
        ...opts
    }));
}
/**
 * Update Playlist
 */
export function updateV1AdminPlaylist(playlistId, updatePlaylistRequest, opts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/admin/playlists/${encodeURIComponent(playlistId)}`, oazapfts.json({
        ...opts,
        method: "PATCH",
        body: updatePlaylistRequest
    })));
}
/**
 * Delete Playlist
 */
export function deleteV1AdminPlaylistsByPlaylistId(playlistId, opts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/admin/playlists/${encodeURIComponent(playlistId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * List Models
 */
export function getV1AdminModels({ provider, modelType, isActive, name, limit, offset } = {}, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/models${QS.query(QS.explode({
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
export function postV1AdminModelsByIdEnable(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/models/${encodeURIComponent(id)}/enable`, {
        ...opts,
        method: "POST"
    }));
}
/**
 * Disable Model
 */
export function postV1AdminModelsByIdDisable(id, updatePlaylistRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/models/${encodeURIComponent(id)}/disable`, oazapfts.json({
        ...opts,
        method: "POST",
        body: updatePlaylistRequest
    })));
}
/**
 * List LoRA Models (admin)
 */
export function getV1AdminLoraModels({ isPublic, baseModelId, userId, search, limit, offset } = {}, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/lora-models${QS.query(QS.explode({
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
export function getV1AdminLoraModelById(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/admin/lora-models/${encodeURIComponent(id)}`, {
        ...opts
    }));
}
/**
 * Get all labels
 */
export function getV1Labels(opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/labels", {
        ...opts
    }));
}
/**
 * Create Prompt Enhancement Generation
 */
export function postV1PromptEnhancer(generationV2Request, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/generations/prompt_enhancer", oazapfts.json({
        ...opts,
        method: "POST",
        body: generationV2Request
    })));
}
/**
 * Create Captioning Generation
 */
export function postV1Captioning(generationV2Request, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/generations/captioning", oazapfts.json({
        ...opts,
        method: "POST",
        body: generationV2Request
    })));
}
/**
 * Create Human Generation
 */
export function postV1HumanGeneration(generationV2Request, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/generations/human", oazapfts.json({
        ...opts,
        method: "POST",
        body: generationV2Request
    })));
}
/**
 * Assign a label to a playlist
 */
export function assignPlaylistLabelPost(createLabelRequest, opts) {
    return oazapfts.ok(oazapfts.fetchText("/v1/labels/playlist", oazapfts.json({
        ...opts,
        method: "POST",
        body: createLabelRequest
    })));
}
/**
 * Force assign a label to a playlist
 */
export function assignPlaylistLabelPut(createLabelRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/labels/playlist", oazapfts.json({
        ...opts,
        method: "PUT",
        body: createLabelRequest
    })));
}
/**
 * Trigger Finetuning
 */
export function triggerFinetuning(triggerFinetuningRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/finetuning", oazapfts.json({
        ...opts,
        method: "POST",
        body: triggerFinetuningRequest
    })));
}
/**
 * List Finetuning Jobs
 */
export function listFinetunings(opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/finetuning", {
        ...opts
    }));
}
/**
 * Get Finetuning Job
 */
export function getFinetuning(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/finetuning/${encodeURIComponent(id)}`, {
        ...opts
    }));
}
/**
 * List statuses for a finetuning job
 */
export function getFinetuningStatuses(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/finetuning/${encodeURIComponent(id)}/status`, {
        ...opts
    }));
}
/**
 * List finetuning jobs for a sequence
 */
export function listFinetuningsBySequence(sequenceId, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/sequences/${encodeURIComponent(sequenceId)}/finetunings`, {
        ...opts
    }));
}
/**
 * Trigger Finetuning V2 (Easy Finetuning)
 */
export function triggerFinetuningV2(finetuningRequestV2, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/easy_finetuning", oazapfts.json({
        ...opts,
        method: "POST",
        body: finetuningRequestV2
    })));
}
/**
 * List LoRA Models
 */
export function listLoraModels({ isPublic, baseModelId, limit, offset } = {}, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/lora-models${QS.query(QS.explode({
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
export function postV1LoraModels(updateLoraModelRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/lora-models", oazapfts.json({
        ...opts,
        method: "POST",
        body: updateLoraModelRequest
    })));
}
/**
 * Get LoRA Model
 */
export function getLoraModel(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/lora-models/${encodeURIComponent(id)}`, {
        ...opts
    }));
}
/**
 * Toggle LoRA model visibility
 */
export function toggleLoraModelVisibility(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/lora-models/${encodeURIComponent(id)}`, {
        ...opts,
        method: "PATCH"
    }));
}
/**
 * Soft delete a LoRA model
 */
export function deleteLoraModel(id, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/lora-models/${encodeURIComponent(id)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Create Subscription
 */
export function createSubscription(createSubscriptionRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/subscriptions", oazapfts.json({
        ...opts,
        method: "POST",
        body: createSubscriptionRequest
    })));
}
/**
 * List Subscriptions
 */
export function listSubscriptions(opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/subscriptions", {
        ...opts
    }));
}
/**
 * Get Subscription
 */
export function getSubscription(subscriptionId, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/subscriptions/${encodeURIComponent(subscriptionId)}`, {
        ...opts
    }));
}
/**
 * Cancel Subscription
 */
export function cancelSubscription(subscriptionId, opts) {
    return oazapfts.ok(oazapfts.fetchText(`/v1/subscriptions/${encodeURIComponent(subscriptionId)}`, {
        ...opts,
        method: "DELETE"
    }));
}
/**
 * Create Wallet
 */
export function createWallet(createWalletRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/wallets", oazapfts.json({
        ...opts,
        method: "POST",
        body: createWalletRequest
    })));
}
/**
 * List Wallets
 */
export function listWallets(opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/wallets", {
        ...opts
    }));
}
/**
 * Get Wallet
 */
export function getWallet(walletId, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/wallets/${encodeURIComponent(walletId)}`, {
        ...opts
    }));
}
/**
 * Update Wallet Credits
 */
export function updateWalletCredits(walletId, updateWalletCreditsRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/wallets/${encodeURIComponent(walletId)}/credits`, oazapfts.json({
        ...opts,
        method: "PATCH",
        body: updateWalletCreditsRequest
    })));
}
/**
 * Generate Checkout URL
 */
export function generateCheckoutUrl(opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/wallets/recharge/checkout-url", {
        ...opts,
        method: "POST"
    }));
}
/**
 * Get Wallet Recharge Status
 */
export function getWalletRechargeStatus(opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/wallets/recharge/status", {
        ...opts
    }));
}
/**
 * Recharge Wallet
 */
export function rechargeWallet(walletId, rechargeWalletRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/wallets/${encodeURIComponent(walletId)}/recharge`, oazapfts.json({
        ...opts,
        method: "POST",
        body: rechargeWalletRequest
    })));
}
/**
 * Create Stripe Checkout Session for Wallet Recharge
 */
export function createRechargeCheckout(walletId, createRechargeCheckoutRequest, opts) {
    return oazapfts.ok(oazapfts.fetchJson(`/v1/wallets/${encodeURIComponent(walletId)}/recharge/checkout`, oazapfts.json({
        ...opts,
        method: "POST",
        body: createRechargeCheckoutRequest
    })));
}
/**
 * Handle Lago Webhook
 */
export function handleLagoWebhook(lagoWebhookPayload, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/webhooks/lago", oazapfts.json({
        ...opts,
        method: "POST",
        body: lagoWebhookPayload
    })));
}
/**
 * Handle Stripe Webhook
 */
export function handleStripeWebhook(body, opts) {
    return oazapfts.ok(oazapfts.fetchJson("/v1/webhooks/stripe", oazapfts.json({
        ...opts,
        method: "POST",
        body
    })));
}
