import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import json from '@rollup/plugin-json';

export default {
    input: 'src/index.ts',
    output: {
        dir: 'dist',
        format: 'iife',
        name: 'GasEntry',
        footer: `
function onOpen() { return GasEntry.onOpen.apply(this, arguments); }
function refreshData() { return GasEntry.refreshData.apply(this, arguments); }
function showGenerations() { return GasEntry.showGenerations.apply(this, arguments); }
function generateImageAndShow() { return GasEntry.generateImageAndShow.apply(this, arguments); }


/**
 * Get list of recent generations
 * @return {string[][]} Table of generations
 * @customfunction
 */
function EYOH_GET_MY_GENERATIONS() { return GasEntry.EYOH_GET_MY_GENERATIONS.apply(this, arguments); }

/**
 * Create a text-to-image generation
 * @param {string} prompt The text prompt
 * @return {string} Generation ID
 * @customfunction
 */
function EYOH_CREATE_IMAGE() { return GasEntry.EYOH_CREATE_IMAGE.apply(this, arguments); }

/**
 * Create a text-to-video generation
 * @param {string} prompt The text prompt
 * @return {string} Generation ID
 * @customfunction
 */
function EYOH_CREATE_VIDEO() { return GasEntry.EYOH_CREATE_VIDEO.apply(this, arguments); }

/**
 * Create a custom generation with full control
 * @param {string} prompt The text prompt
 * @param {string} model The model name
 * @param {string} type The generation type
 * @param {string} optionsJson Optional JSON options
 * @return {string} Generation ID
 * @customfunction
 */
function EYOH_GENERATE_CUSTOM() { return GasEntry.EYOH_GENERATE_CUSTOM.apply(this, arguments); }

/**
 * Get list of available models
 * @return {string[][]} Table of models
 * @customfunction
 */
function EYOH_GET_MODELS() { return GasEntry.EYOH_GET_MODELS.apply(this, arguments); }

/**
 * Get a single generation by ID.
 * @customfunction
 */
function EYOH_GET_GENERATION_BY_ID() { return GasEntry.EYOH_GET_GENERATION_BY_ID.apply(this, arguments); }

/**
 * Get list of sequences
 * @return {string[][]} Table of sequences
 * @customfunction
 */
function EYOH_GET_SEQUENCES() { return GasEntry.EYOH_GET_SEQUENCES.apply(this, arguments); }

/**
 * Get generations for a sequence
 * @param {string} sequenceId Sequence identifier
 * @return {string[][] | string} Table of generations
 * @customfunction
 */
function EYOH_GET_SEQUENCE_GENERATIONS() { return GasEntry.EYOH_GET_SEQUENCE_GENERATIONS.apply(this, arguments); }

/**
 * Enhance a prompt using Dheyo's prompt_enhancer.
 * @param {string} prompt The original prompt to enhance
 * @param {string} [mediaType] Optional media type ("image" or "video"), defaults to "image"
 * @return {string} The enhanced prompt
 * @customfunction
 */
function EYOH_ENHANCE_PROMPT() { return GasEntry.EYOH_ENHANCE_PROMPT.apply(this, arguments); }
        `
    },
    plugins: [
        nodeResolve({
            browser: true,
            preferBuiltins: false,
        }),
        commonjs(),
        json(),
        typescript({
            compilerOptions: {
                target: 'ES2019',
                lib: ['es2019'],
            }
        }),
    ],
};