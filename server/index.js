const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');


const app = express();
app.use(cors());
app.use(bodyParser.json());


// In-memory examples/templates per engine (useful for offline dev)
const TEMPLATES = {
mermaid: {
default: `sequenceDiagram\n actor User\n participant Login\n participant Auth\n participant Dashboard\n User->>Login: Enter username/password\n Login->>Auth: Validate credentials\n Auth-->>Login: Success\n Login->>Dashboard: Redirect to homepage`
},
drawio: { default: '<mxGraphModel><!-- TODO: draw.io XML here --></mxGraphModel>' },
plantuml: { default: '@startuml\nAlice -> Bob: Hello\n@enduml' }
};


// Stub AI function: replace with real provider call
async function aiToDiagram({ engine, prompt, syntax }) {
// Heuristic stub for Mermaid flow/sequence detection
if (engine === 'mermaid') {
const p = (prompt || '').toLowerCase();
if (p.includes('flowchart') || p.includes('decision') || p.includes('if')) {
return `flowchart TD\n A[Start] --> B{Decision?}\n B -- Yes --> C[Do thing]\n B -- No --> D[Other thing]\n C --> E[End]\n D --> E[End]`;
}
// edit example
if (syntax && p.includes('forgot')) {
return `sequenceDiagram\n actor User\n participant Login\n participant Auth\n participant Email\n participant Dashboard\n User->>Login: Enter username/password\n Login->>Auth: Validate credentials\n alt Invalid credentials\n Login->>User: Show error\n User->>Login: Click \"Forgot password\"\n Login->>Email: Send reset link\n Email-->>User: Reset link\n else Valid\n Auth-->>Login: Success\n Login->>Dashboard: Redirect\n end`;
}
// default sequence
return TEMPLATES.mermaid.default;
}
if (engine === 'drawio') return TEMPLATES.drawio.default;
if (engine === 'plantuml') return TEMPLATES.plantuml.default;
throw new Error('Unsupported engine');
}


app.post('/api/generate-diagram', async (req, res) => {
try {
const { engine = 'mermaid', prompt = '' } = req.body || {};
const syntax = await aiToDiagram({ engine, prompt });
res.json({ engine, syntax });
} catch (e) {
res.status(500).send(e.message || String(e));
}
});


app.post('/api/edit-diagram', async (req, res) => {
try {
const { engine = 'mermaid', prompt = '', syntax = '' } = req.body || {};
const updated = await aiToDiagram({ engine, prompt, syntax });
res.json({ engine, syntax: updated });
} catch (e) {
res.status(500).send(e.message || String(e));
}
});


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`FlowLens AI server listening on http://localhost:${PORT}`));