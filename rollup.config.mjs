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
function GET_USER_USAGE() { return GasEntry.GET_USER_USAGE.apply(this, arguments); }
function GET_MY_GENERATIONS() { return GasEntry.GET_MY_GENERATIONS.apply(this, arguments); }
function CREATE_IMAGE() { return GasEntry.CREATE_IMAGE.apply(this, arguments); }
function CREATE_VIDEO() { return GasEntry.CREATE_VIDEO.apply(this, arguments); }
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