# Task Management Dashboard Repository Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Clean up the Task Management Dashboard project repository by auditing and removing obsolete files, unused code, redundant documentation, and temporary build artifacts while strictly preserving all essential application code, test suites, build configs, dependencies, CI/CD pipelines, and primary documentation.

**Architecture:** Pure vanilla JavaScript client application structured into modular state management (`src/modules/state.js`), pure business logic (`src/modules/logic.js`), and component rendering (`src/components/ui.js`) bundled with Vite, tested with Vitest/jsdom, deployed via Vercel, and automated through GitHub Actions.

**Tech Stack:** JavaScript (ES modules), HTML5, CSS3, Vite, Vitest, JSDOM, Vercel CLI, GitHub Actions CI/CD.

**Spec:** User prompt: "complete cleanup of the project and remove anything that is unnecessary, redundant, unused, or unrelated to the Task Management Dashboard".

## Global Constraints

- Do not redesign the application or modify working user-facing dashboard functionality.
- Do not change the technology stack.
- Preserve all required configuration and deployment files: `.github/workflows/ci-cd.yml`, `vercel.json`, `vite.config.js`, `.gitignore`, `package.json`, `package-lock.json`, `index.html`, and `README.md`.
- Keep `README.md` as the sole primary documentation; eliminate any duplicate or secondary markdown documentation.
- Maintain green test suite (`npm test`) and successful production build (`npm run build`).
- Ensure clean dependency installation via `npm ci`.

## Review Focus

1. **Obsolete Implementation File (`src/app.js`)**: Ensure `src/app.js` is not imported by `src/main.js`, `index.html`, or `tests/app.test.js` before deletion.
2. **Design System Artifacts (`design-system/`)**: Verify that CSS variables, tokens, and `MASTER.md` are completely unused by `src/styles.css`, `index.html`, or JS modules before deletion.
3. **Build Output & Gitignore Alignment (`dist/`)**: Ensure `dist/` is listed in `.gitignore` so generated build artifacts are not committed to source control.
4. **Dependency Integrity**: Verify all four devDependencies (`jsdom`, `vercel`, `vite`, `vitest`) correspond strictly to required test, build, and deploy tasks, with zero unnecessary packages.
5. **CI/CD Pipeline & Vercel Configuration**: Confirm `.github/workflows/ci-cd.yml` steps and `vercel.json` paths match the repository structure without breaking.

---

### Task 1: Audit and Remove Obsolete Source Code (`src/app.js`)

**Files:**
- Delete: `src/app.js`
- Preserve: `src/main.js`, `src/styles.css`, `src/components/ui.js`, `src/modules/logic.js`, `src/modules/state.js`
- Test: `tests/app.test.js`

**Interfaces:**
- Consumes: `src/modules/logic.js`, `src/modules/state.js` in `src/main.js` and `tests/app.test.js`
- Produces: Clean `src/` directory containing only active modules

- [ ] **Step 1: Verify `src/app.js` is completely unreferenced**

Run search across codebase to ensure no module imports `src/app.js`:
```bash
grep -rn "app\.js" src/ index.html tests/ vite.config.js
```
Expected: Output is empty (no file references `app.js`).

- [ ] **Step 2: Delete `src/app.js`**

Run:
```bash
rm -f src/app.js
```

- [ ] **Step 3: Run Vitest and Vite build to confirm zero regressions**

Run:
```bash
npm test && npm run build
```
Expected: All tests pass and build succeeds.

---

### Task 2: Remove Unused Design System Directory and Redundant Documentation

**Files:**
- Delete: `design-system/` (including `taskboard/MASTER.md`, `tokens.css`, `tokens.json`, `pages/`)
- Preserve: `README.md` (main documentation)

**Interfaces:**
- Consumes: None (independent generated files)
- Produces: Clean root repository structure with single `README.md`

- [ ] **Step 1: Verify `design-system` assets are not referenced anywhere in active code**

Run:
```bash
grep -rn "design-system" src/ index.html vite.config.js tests/
```
Expected: Output is empty.

- [ ] **Step 2: Delete `design-system/` directory**

Run:
```bash
rm -rf design-system
```

- [ ] **Step 3: Confirm main `README.md` is intact and no stray markdown files remain outside documentation standards**

Run:
```bash
find . -maxdepth 2 -name "*.md" -not -path "*/node_modules/*"
```
Expected: Only `./README.md` (and optionally project planning docs) are present.

---

### Task 3: Clean Generated Build Artifacts

**Files:**
- Delete: `dist/` (build output)
- Verify: `.gitignore`

**Interfaces:**
- Consumes: `.gitignore`
- Produces: Clean working directory ready for CI clean builds

- [ ] **Step 1: Check `.gitignore` rules for build artifacts**

Run:
```bash
grep "dist" .gitignore
```
Expected: `dist` is listed in `.gitignore`.

- [ ] **Step 2: Remove local `dist/` build directory**

Run:
```bash
rm -rf dist
```

- [ ] **Step 3: Rebuild project to confirm clean generation of `dist/`**

Run:
```bash
npm run build
```
Expected: Vite build completes and recreates clean `dist/` directory with `index.html` and bundled assets.

---

### Task 4: Audit Dependencies and Lockfile

**Files:**
- Modify: `package.json`
- Update: `package-lock.json`

**Interfaces:**
- Consumes: `package.json` devDependencies
- Produces: Minimal dependency set without redundant packages

- [ ] **Step 1: Audit each dependency against GitHub Actions and package scripts**

Analysis:
- `vite`: Required by `npm run dev`, `npm run build`, `npm run preview`.
- `vitest`: Required by `npm test`.
- `jsdom`: Required by `vite.config.js` (`test: { environment: 'jsdom' }`) for Vitest tests.
- `vercel`: Checked against package scripts and `.github/workflows/ci-cd.yml`.
  - In `package.json` scripts: none invoke `vercel`.
  - In CI/CD (`.github/workflows/ci-cd.yml`): lines 37 and 67 explicitly run `npm install -g vercel`.
  - Conclusion: Local `vercel` dependency in `devDependencies` is redundant and unnecessary.

- [ ] **Step 2: Remove `vercel` from `devDependencies` and update lockfile**

Run:
```bash
npm uninstall vercel
```
Expected: `vercel` is removed from `package.json` and `package-lock.json` is cleanly updated.

- [ ] **Step 3: Verify clean install with `npm ci`**

Run:
```bash
npm ci
```
Expected: Clean installation without errors or vulnerabilities.

---

### Task 5: Final Comprehensive Verification and CI/CD Validation

**Files:**
- Inspect: `.github/workflows/ci-cd.yml`, `vercel.json`, `index.html`, `src/`

**Interfaces:**
- Consumes: Entire project repository
- Produces: Final audit report

- [ ] **Step 1: Run automated test suite**

Run:
```bash
npm test
```
Expected: 1 test file passed, 5 tests passed.

- [ ] **Step 2: Run production build**

Run:
```bash
npm run build
```
Expected: Successful build output in `dist/`.

- [ ] **Step 3: Validate Vercel and CI/CD configuration files**

Verify:
- `vercel.json` exists with `buildCommand` and `outputDirectory`.
- `.github/workflows/ci-cd.yml` correctly targets `npm ci`, `npm test`, `vercel pull`, `vercel build`, and `vercel deploy`.

- [ ] **Step 4: Remove temporary planning artifacts to keep `README.md` as sole documentation**

Run:
```bash
rm -rf docs
```
Expected: `docs/` is removed; only `README.md` remains as permanent documentation.

- [ ] **Step 5: Generate final audit summary report**

Compile report detailing:
- Files and folders deleted
- Dependencies evaluated and preserved
- Essential files preserved
- Test and build results
- Confirmation of application and deployment readiness
