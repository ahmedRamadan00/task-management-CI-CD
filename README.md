# Task board

A small task list used to demonstrate a real CI/CD pipeline: Test, Build, and Deploy.

## CI/CD Pipeline
The pipeline uses three separate GitHub Actions jobs:
1. **Test**: Runs Vitest automated tests.
2. **Build**: Pulls Vercel configuration, runs `vercel build --prod` to generate `.vercel/output`, and uploads this as an artifact.
3. **Deploy**: Downloads the `.vercel/output` artifact and runs `vercel deploy --prebuilt --prod`.

## Workflow
- **Triggers**: 
  - `push` to `main` executes all jobs (Test, Build, Deploy).
  - `pull_request` to `main` executes Test and Build jobs only.
- **Job Dependencies**: `Test → Build → Deploy`.
- **Artifacts**: `.vercel/output` is generated in Build and passed to Deploy.
- **Vercel Deployment**: No application rebuilding happens in the Deploy job.

## Setup Instructions
1. **Vercel CLI**: `npm install -g vercel`
2. **Link Project**: `vercel link` (this creates `.vercel/project.json` containing `orgId` and `projectId`)
3. **GitHub Secrets**: Add to Settings → Secrets and variables → Actions:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`

## Verify Deployment
Push to `main`. After successful workflow completion, the Deploy job log will display the live URL.
