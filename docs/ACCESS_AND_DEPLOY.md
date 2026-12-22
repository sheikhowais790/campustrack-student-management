# GitHub access, local permissions and deployment checklist

No account permissions have been granted or changed by generating this project. Keep all passwords, access tokens, database URLs and deployment secrets private.

## Local machine permissions

- Install Node.js 20+ and npm 10+.
- Install Docker Desktop if using the recommended Compose workflow; start Docker before running Compose.
- Extract the ZIP into a folder where your Windows user can read/write files.
- Open the extracted `campustrack` folder in VS Code.
- In the VS Code terminal, allow PowerShell to run commands in the project folder. No administrator shell is normally required for npm or Git commands.

## GitHub permissions you need

- A GitHub account.
- Permission to create a new repository under your account or an organization where you have repository-creation rights.
- Git installed and authenticated using Git Credential Manager, GitHub CLI, or SSH.
- For an organization repository, an owner may need to authorize the selected authentication method and grant write access.

Do not paste a GitHub personal access token into chat or commit it to this repository.

### Push from Windows PowerShell

Run these commands from the project root after creating an empty GitHub repository in your browser. Replace the URL with your own repository URL:

```powershell
git init
git add .
git commit -m "Initial CampusTrack student management system"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

If Git prompts you to authenticate, complete the browser/device flow. Do not use the demo admin password as a GitHub password.

## Deployment permissions you need

- A hosting account that can create a Docker web service.
- Permission to create or attach a managed PostgreSQL database.
- Permission to set environment variables/secrets and deploy from a Git repository.
- A successful build using the repository's Dockerfile.

### Required deployment environment

Set `DATABASE_URL`, `JWT_SECRET`, `NODE_ENV=production`, `CLIENT_ORIGIN`, `SEED_ADMIN_EMAIL`, and `SEED_ADMIN_PASSWORD` in the hosting dashboard. Generate a long random JWT secret and a unique strong admin password. Do not use values from `.env.example` in production.

Deploy using the repository-root `Dockerfile`. Configure the platform's health check to `GET /api/health`. The Docker startup command applies committed migrations before the web server starts. After the first successful deployment, run this one-off command in the host's release/job/console facility:

```bash
npm run db:seed -w @campustrack/api
```

Use the host's private database URL and internal networking. Do not open PostgreSQL to the public internet. Check your host's current documentation for exact service settings, TLS, persistent storage and pricing; this repo intentionally avoids hardcoding provider-specific assumptions.

## Before sharing the public URL

- Confirm the app's public domain is listed in `CLIENT_ORIGIN`.
- Replace seeded admin credentials before running the seed command.
- Verify login, read/write roles, student create/search, course creation, enrollment uniqueness and attendance upsert.
- Check that `/api/health` responds and that the app remains healthy after restart.
- Confirm the host's database backups, retention, TLS and secret management settings.
- Do not use production student or health data in this demo project.
