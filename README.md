# FlowLens AI — Your AI diagram assistant for Jira & Confluence


This is a local/Codespaces-ready MVP to prototype the **AI → diagram** workflow with an **engine-agnostic** design. It ships with Mermaid rendering now and leaves hooks for draw.io/PlantUML later.


## Quick start (local or Codespaces)
1. Open in **GitHub Codespaces** (or locally with Node 20).
2. `npm install`
3. `npm run dev` → runs frontend (Vite @ 3000) and backend (Express @ 4000) concurrently.
4. Navigate to `http://localhost:3000` → describe a diagram, generate, edit syntax, and preview live.


## Debugging
- Use the provided **.vscode/launch.json**. The **compound** runs both frontend + backend.
- Set breakpoints in `server/index.js` or any React component.


## Engine-agnostic design
- Frontend keeps `engine` and `diagramSyntax` generic.
- `DiagramRenderer` branches on engine and calls a specific renderer.
- API endpoints are generic: `/api/generate-diagram`, `/api/edit-diagram` with `{ engine, prompt, syntax }`.


## Adding new engines
1. **Rendering**: implement a branch in `DiagramRenderer.jsx`.
2. **Generation**: update `aiToDiagram` in `server/index.js` to produce the engine’s syntax.
3. **UI**: expose the engine in `EngineSelector.jsx`.


## Packaging as a Jira app (later)
- **Forge**: bundle frontend as static assets; call backend via Forge function or external service.
- **Connect**: host this app; point Jira module to your public URL (Codespaces works for dev).


## Security notes
- Do not ship your real AI keys in frontend. Proxy through the backend.
- Sanitize/validate returned syntax before rendering, especially for XML/HTML based engines.
# flowlens-ai
