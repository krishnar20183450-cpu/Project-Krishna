<<<<<<< HEAD
# Project Krishna — Milestone 1

This is the first tiny, safe step toward your private AI companion. It creates a lavender welcome screen and a small local server. **It does not collect, save, or send any personal information.**

## What you are building

- A local Python server (the part that will later hold your private data).
- A React welcome screen (the part you see in your browser).
- A connection check between them.

## Before you begin (one-time installs)

### 1. Install Python

1. Open your web browser and go to [python.org/downloads](https://www.python.org/downloads/).
2. Click the large **Download Python 3** button.
3. Open the downloaded installer.
4. On the first installer page, tick **Add python.exe to PATH**.
5. Click **Install Now**, then **Close** when it finishes.

### 2. Install Node.js

1. Go to [nodejs.org](https://nodejs.org/).
2. Click the **LTS** download button (this is the stable version).
3. Open the downloaded installer.
4. Keep the default choices, clicking **Next** until **Install**, then click **Finish**.

### 3. Open the project folder in VS Code

1. Install [Visual Studio Code](https://code.visualstudio.com/) if you do not already have it.
2. Open VS Code.
3. Click **File** → **Open Folder…**.
4. Choose the `Project-Krishna-Milestone-1` folder.
5. Click **Select Folder**.

## Run it

Open two terminals in VS Code: use **Terminal** → **New Terminal** twice.

### Terminal 1 — the server

Type these commands, pressing Enter after each one:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

If PowerShell says it will not run the activation script, type this once in the same terminal, then repeat the activation command:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Leave this terminal running. When it works, it will say it is running on `http://127.0.0.1:8000`.

### Terminal 2 — the welcome screen

Type:

```powershell
cd frontend
npm install
npm run dev
```

Open the address shown in this terminal. It will normally be `http://localhost:5173`.

## What success looks like

You should see a lavender page titled **Project Krishna**. Under “Local connection,” the status should change to **Connected privately on this device**.

If it says “Not connected yet,” check that Terminal 1 is still running and contains no red error message.

## What the files do

- `backend/app/main.py`: the local server and its simple connection check.
- `backend/requirements.txt`: the Python packages the server needs.
- `frontend/src/App.jsx`: the welcome screen and connection status.
- `frontend/src/index.css`: colors, spacing, dark mode, and responsive design.
- `frontend/package.json`: the frontend tools and run commands.

## Next milestone

After you confirm this screen works, we will add a password-protected local profile and a first journal entry—without adding AI or cloud storage yet.
=======
# Project-Krishna
Private Companion
>>>>>>> c2ea18cf47077170e3f09fb5c6e39a43d4d89a7d
