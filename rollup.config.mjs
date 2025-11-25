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
function showGenerationsWithImages() { return GasEntry.showGenerationsWithImages.apply(this, arguments); }
function GET_USER_USAGE() { return GasEntry.GET_USER_USAGE.apply(this, arguments); }
function getem() { return GasEntry.getem.apply(this, arguments); }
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