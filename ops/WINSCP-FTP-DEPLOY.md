# Website deployment (historical WinSCP / FTP notes)

Operator documentation only — **not** published on katteamevents.com. Production deploys use the Docker image built from `production/` (see repository `ops/vps/`).

This file describes an older optional WinSCP + PowerShell differential FTP workflow for teams that still sync to traditional hosting:

- First run uploads the local site tree.
- Normal runs upload only changed or new files.
- Remote deletion is off by default.

## Prerequisites

1. Install [WinSCP](https://winscp.net/) and ensure `WinSCP.com` is on `PATH`.
2. Run PowerShell from the **repository root** (not from the public web root).

## Credentials

1. Copy `.env.deploy.example` to `.env.deploy.local`.
2. Fill values only in `.env.deploy.local`.
3. Never commit `.env.deploy.local` or share credentials.

Supported variables: `FTP_PROTOCOL`, `FTP_HOST`, `FTP_PORT`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_REMOTE_PATH`.

## Commands

From repository root:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\deploy.ps1 -FirstRun
powershell -ExecutionPolicy Bypass -File .\scripts\deploy.ps1
powershell -ExecutionPolicy Bypass -File .\scripts\deploy.ps1 -DryRun
```

Use `-DeleteRemote` only when you intentionally want remote files removed.

## Exclusions (deploy script)

The script excludes `.git/`, `.vscode/`, `scripts/`, `deploy-logs/`, `.env*`, and other paths listed in the script source.

## Logs

Logs are written under `deploy-logs/` with timestamps. Verify upload scope after each run.