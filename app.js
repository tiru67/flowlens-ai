// README
// Mermaid-AI-Jira-Plugin-MVP (Codespaces-ready)
// Single-file React component + supporting files (inlined) to prototype the AI -> Mermaid workflow inside a Jira issue panel.
// Includes devcontainer + package.json scaffolding for Codespaces with Node.js 20 and launch.json for debugging.

/* ------------------------------------------------------------
   1) src/components/AIDiagramPanel.jsx
   ------------------------------------------------------------ */

import React, { useState, useEffect, useRef } from 'react';

export default function AIDiagramPanel() {
  const [prompt, setPrompt] = useState('Show how the user logs in, validates credentials, and reaches the dashboard.');
  const [mermaid, setMermaid] = useState('sequenceDiagram\n    User->>Login: Enter username/password\n    Login->>Auth: Validate credentials\n    Auth-->>Login: Success\n    Login->>Dashboard: Redirect to homepage');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const mermaidRef = useRef(null);
  const editorRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && !window.mermaid) {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js';
      s.onload = () => {
        window.mermaid.initialize({ startOnLoad: false, theme: 'default' });
        renderMermaid();
      };
      document.body.appendChild(s);
    } else {
      renderMermaid();
    }
  }, []);

  useEffect(() => {
    renderMermaid();
  }, [mermaid]);

  function renderMermaid() {
    const el = mermaidRef.current;
    if (!el || !window.mermaid) return;
    try {
      const id = 'mermaid-' + Math.random().toString(36).substr(2, 9);
      window.mermaid.mermaidAPI.render(id, mermaid, (svgCode) => {
        el.innerHTML = svgCode;
      });
    } catch (e) {
      el.innerHTML = '<pre style="color: red">Mermaid render error: ' + (e.message || e) + '</pre>';
    }
  }

  async function handleGenerate() {
    setLoading(true);
    setError(null);
    try {
      const resp = await fetch('/api/generate-mermaid', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      if (!resp.ok) throw new Error((await resp.text()) || 'Server error');
      const data = await resp.json();
      if (data && data.mermaid) setMermaid(data.mermaid);
    } catch (e) {
      setError(e.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  }

  async function handleAIEdit() {
    setLoading(true);
    setError(null);
    try {
      const resp = await fetch('/api/edit-mermaid', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: prompt + '\n\nEdit request: Add forgot password flow', mermaid }),
      });
      if (!resp.ok) throw new Error((await resp.text()) || 'Server error');
      const data = await resp.json();
      if (data && data.mermaid) setMermaid(data.mermaid);
    } catch (e) {
      setError(e.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4 max-w-full">
      <h2 className="text-2xl font-semibold mb-3">AI → Mermaid Diagram (Prototype)</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Describe the diagram (natural language)</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full h-28 p-2 border rounded mt-1"
          />

          <div className="mt-3 flex space-x-2">
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="px-4 py-2 rounded shadow bg-blue-600 text-white disabled:opacity-50"
            >
              {loading ? 'Generating...' : 'Generate diagram'}
            </button>

            <button
              onClick={handleAIEdit}
              disabled={loading}
              className="px-4 py-2 rounded shadow bg-green-600 text-white disabled:opacity-50"
            >
              {loading ? 'Working...' : 'AI: Add forgot-password flow'}
            </button>

            <button
              onClick={() => { navigator.clipboard && navigator.clipboard.writeText(mermaid); }}
              className="px-3 py-2 rounded border"
            >
              Copy Mermaid
            </button>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium">Mermaid syntax (editable)</label>
            <textarea
              ref={editorRef}
              value={mermaid}
              onChange={(e) => setMermaid(e.target.value)}
              className="w-full h-48 p-2 border rounded mt-1 font-mono text-sm"
            />
            {error && <p className="text-red-600 mt-2">{error}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Live preview</label>
          <div className="mt-1 p-4 border rounded min-h-[300px] overflow-auto bg-white">
            <div ref={mermaidRef} />
          </div>

          <div className="mt-3 text-sm text-gray-600">
            Tip: Edit the Mermaid syntax on the left and watch the preview update. Use the AI buttons to generate or refine.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------
   2) server/index.js (stub backend)
   ------------------------------------------------------------ */

/*
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
app.use(bodyParser.json());

async function aiToMermaid(prompt, contextMermaid = null) {
  // Stub: replace with real AI call
  return `sequenceDiagram\n    User->>Login: Enter username/password\n    Login->>Auth: Validate credentials\n    Auth-->>Login: Success\n    Login->>Dashboard: Redirect to homepage`;
}

app.post('/api/generate-mermaid', async (req, res) => {
  const { prompt } = req.body;
  const mermaid = await aiToMermaid(prompt);
  res.json({ mermaid });
});

app.post('/api/edit-mermaid', async (req, res) => {
  const { prompt, mermaid } = req.body;
  const newMermaid = await aiToMermaid(prompt, mermaid);
  res.json({ mermaid: newMermaid });
});

app.listen(4000, () => console.log('Server running on http://localhost:4000'));
*/

/* ------------------------------------------------------------
   3) .devcontainer/devcontainer.json
   ------------------------------------------------------------ */

/*
{
  "name": "Mermaid AI Plugin Dev",
  "image": "mcr.microsoft.com/devcontainers/javascript-node:20",
  "postCreateCommand": "npm install",
  "forwardPorts": [3000, 4000],
  "customizations": {
    "vscode": {
      "extensions": [
        "dbaeumer.vscode-eslint",
        "ms-vscode.js-debug"
      ]
    }
  }
}
*/

/* ------------------------------------------------------------
   4) package.json (root)
   ------------------------------------------------------------ */

/*
{
  "name": "mermaid-ai-jira-plugin-mvp",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "server": "nodemon server/index.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "body-parser": "^1.20.2",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "nodemon": "^3.0.2"
  }
}
*/

/* ------------------------------------------------------------
   5) .vscode/launch.json (debug config)
   ------------------------------------------------------------ */

/*
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug Express Backend",
      "skipFiles": ["<node_internals>/**"],
      "program": "${workspaceFolder}/server/index.js",
      "runtimeExecutable": "node",
      "restart": true,
      "console": "integratedTerminal"
    },
    {
      "type": "pwa-chrome",
      "request": "launch",
      "name": "Debug Frontend (Vite)",
      "url": "http://localhost:3000",
      "webRoot": "${workspaceFolder}/src"
    }
  ]
}
*/

/* ------------------------------------------------------------
   6) notes.md
   ------------------------------------------------------------
   - Codespaces will now default to Node.js 20.
   - Run `npm run dev` for frontend and `npm run server` for backend.
   - Frontend (React + Vite) runs at port 3000.
   - Backend (Express) runs at port 4000.
   - You can debug backend with VS Code using the "Debug Express Backend" config.
   - You can debug frontend in Chrome (attached to Vite) using the "Debug Frontend (Vite)" config.
   - Later: wrap frontend in Atlassian Forge or Connect.
*/
