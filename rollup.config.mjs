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

/**
 * Get current user usage stats
 * @return {string} Usage info
 * @customfunction
 */
function GET_USER_USAGE() { return GasEntry.GET_USER_USAGE.apply(this, arguments); }

/**
 * Get list of recent generations
 * @return {string[][]} Table of generations
 * @customfunction
 */
function GET_MY_GENERATIONS() { return GasEntry.GET_MY_GENERATIONS.apply(this, arguments); }

/**
 * Create a text-to-image generation
 * @param {string} prompt The text prompt
 * @return {string} Generation ID
 * @customfunction
 */
function CREATE_IMAGE() { return GasEntry.CREATE_IMAGE.apply(this, arguments); }

/**
 * Create a text-to-video generation
 * @param {string} prompt The text prompt
 * @return {string} Generation ID
 * @customfunction
 */
function CREATE_VIDEO() { return GasEntry.CREATE_VIDEO.apply(this, arguments); }

/**
 * Create a custom generation with full control
 * @param {string} prompt The text prompt
 * @param {string} model The model name
 * @param {string} type The generation type
 * @param {string} optionsJson Optional JSON options
 * @return {string} Generation ID
 * @customfunction
 */
function GENERATE_CUSTOM() { return GasEntry.GENERATE_CUSTOM.apply(this, arguments); }

/**
 * Get list of available models
 * @return {string[][]} Table of models
 * @customfunction
 */
function GET_MODELS() { return GasEntry.GET_MODELS.apply(this, arguments); }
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