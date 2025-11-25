# Dwarpaal

Welcome to the Dwarpaal monorepo. This repository contains the complete Dwarpaal project, including the backend services, the user interface, and a shared API client library. This project is managed as a monorepo using **pnpm workspaces**.

## Core Technologies

-   **Package Manager:** [pnpm](https://pnpm.io/) (v10.x or higher)
-   **API Client Generator:** [oazapfts](https://www.npmjs.com/package/oazapfts)
-   **UI Framework:** React (Vite)
-   **Language:** TypeScript

## Project Structure

The repository is organized into the following key packages:

```
/dwarpaal
  |- UI/
  |  |- divq/              <-- The React frontend application (`dheyo-divq`)
  |
  |- heyojs/                <-- The publishable API client library (`@dheyoai/heyojs`)
  |  |- src/
  |  |  |- generated.ts   <-- Auto-generated code from the API spec (DO NOT EDIT)
  |  |  |- index.ts       <-- The client wrapper and configuration logic
  |  
  |
  |- crates/                <-- Rust backend services
  |  |- dwarapi/
  |     |- swagger.yaml       <-- The OpenAPI specification file
  |- .gitignore
  |- package.json           <-- Root configuration for the monorepo
  |- pnpm-workspace.yaml    <-- Defines the locations of all workspace packages
  |- tsconfig.json          <-- (If you have a root tsconfig)```

## Prerequisites

Before you begin, ensure you have the following installed on your system:
1.  **Node.js** (v18 or higher)
2.  **pnpm** (v10 or higher) installed globally:
    ```bash
    npm install -g pnpm
    ```

## Getting Started

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd dwarpaal
    ```

2.  **Install all dependencies:**
    Run this command from the **root** of the repository. It will read the `pnpm-workspace.yaml` file and install dependencies for all packages (`heyojs`, `dheyo-divq`, etc.).
    ```bash
    pnpm install
    ```

## Development Workflow

All commands should be run from the **root** of the `dwarpaal` repository.

### Running the UI and Library Together

This is the most common workflow. It will start the UI's dev server and automatically watch for changes in the `heyojs` library.

1.  **Start the `heyojs` build in watch mode:**
    This will automatically recompile the library whenever you make a change.
    ```bash
    pnpm --filter @dheyoai/heyojs dev
    ```

2.  **In a separate terminal, start the UI dev server:**
    ```bash
    pnpm --filter dheyo-divq dev
    ```
    Your React application will now be running, and any changes you save in the `heyojs` source code will be instantly reflected in the UI.

### Managing the API Client (`@dheyoai/heyojs`)

The API client is generated from the OpenAPI specification file located at `heyojs/swagger.yaml`.

**When the backend API changes, you must regenerate the client:**

1.  Get the updated `swagger.yaml` file from the backend team.
2.  Place it in the `dwarapi` directory.
3.  Run the `generate` command from the root:
    ```bash
    pnpm --filter @dheyoai/heyojs generate
    ```
    This will update `heyojs/src/generated.ts` with the new API functions and types.

## Building for Production

To create a production-ready build of all packages, run the following command from the root:

```bash
pnpm -r build
```
This command will run the `build` script in each package in the correct dependency order (i.e., it will build `heyojs` before it builds `dheyo-divq`). The build output for the UI will be located in `UI/divq/dist`.

## Publishing the `@dheyoai/heyojs` Library

The API client is a standalone package that can be published to a private registry like GitHub Packages.

### Manual Publishing

1.  **Log in to the GitHub Packages registry:**
    You only need to do this once. You will need a GitHub Personal Access Token (PAT) with `read:packages` and `write:packages` scopes.
    ```bash
    npm login --registry=https://npm.pkg.github.com
    ```

2.  **Bump the version number:**
    Navigate into the package directory and use the `npm version` command.
    ```bash
    cd heyojs
    npm version patch # or minor, major
    cd ..
    ```

3.  **Publish the package:**
    Run the publish command from the **root** of the monorepo. The `prepublishOnly` script will automatically build the package before publishing.
    ```bash
    pnpm --filter @dheyoai/heyojs publish
    ```

## CI/CD Automation with GitHub Actions

This repository can be configured to automatically build and publish the `@dheyoai/heyojs` package when a new version is tagged.

1.  **Add the `NPM_TOKEN` Secret:**
    -   In your GitHub repository, go to **Settings > Secrets and variables > Actions**.
    -   Click **New repository secret**.
    -   Name the secret `NPM_TOKEN`.
    -   For the value, paste your GitHub Personal Access Token (the same one used for `npm login`).

2.  **Create the Workflow File:**
    Create a new file at `.github/workflows/publish.yml` with the following content:

    ```yaml
    name: Build, Test, and Publish

    on:
      push:
        branches:
          - main # Run build and test on every push to main
      pull_request:
        branches:
          - main # Run build and test for pull requests

    jobs:
      build_and_test:
        name: Build & Test
        runs-on: ubuntu-latest
        steps:
          - name: Checkout Code
            uses: actions/checkout@v4

          - name: Setup pnpm
            uses: pnpm/action-setup@v3
            with:
              version: 10

          - name: Setup Node.js
            uses: actions/setup-node@v4
            with:
              node-version: '20'
              cache: 'pnpm'

          - name: Install Dependencies
            run: pnpm install

          - name: Build All Packages
            run: pnpm -r build
      
      publish_heyojs:
        name: Publish @dheyoai/heyojs
        needs: build_and_test
        runs-on: ubuntu-latest
        # This job only runs when a new tag is pushed (e.g., v1.0.1)
        if: startsWith(github.ref, 'refs/tags/')
        
        steps:
          - name: Checkout Code
            uses: actions/checkout@v4

          - name: Setup pnpm
            uses: pnpm/action-setup@v3
            with:
              version: 10

          - name: Setup Node.js
            uses: actions/setup-node@v4
            with:
              node-version: '20'
              cache: 'pnpm'
              # Set the registry to GitHub Packages
              registry-url: 'https://npm.pkg.github.com'
          
          - name: Install Dependencies
            run: pnpm install

          - name: Publish to GitHub Packages
            # The NODE_AUTH_TOKEN is automatically used by pnpm
            run: pnpm --filter @dheyoai/heyojs publish --no-git-checks
            env:
              NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
    ```
    This workflow will build and test on every push, but will only publish the `@dheyoai/heyojs` package when you create and push a new Git tag.
