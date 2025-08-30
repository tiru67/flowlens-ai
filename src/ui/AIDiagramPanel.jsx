import React, { useState } from 'react';
import DiagramRenderer from './DiagramRenderer.jsx';
import DiagramEditor from './DiagramEditor.jsx';
import EngineSelector from './EngineSelector.jsx';


export default function AIDiagramPanel() {
const [engine, setEngine] = useState('mermaid'); // future: 'drawio', 'plantuml'
const [prompt, setPrompt] = useState('Show how the user logs in, validates credentials, and reaches the dashboard.');
const [diagramSyntax, setDiagramSyntax] = useState(
'sequenceDiagram\n actor User\n participant Login\n participant Auth\n participant Dashboard\n User->>Login: Enter username/password\n Login->>Auth: Validate credentials\n Auth-->>Login: Success\n Login->>Dashboard: Redirect to homepage'
);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);


async function callApi(path, body) {
const resp = await fetch(path, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(body)
});
if (!resp.ok) throw new Error(await resp.text());
return resp.json();
}


async function handleGenerate() {
setLoading(true); setError(null);
try {
const { syntax } = await callApi('/api/generate-diagram', { engine, prompt });
setDiagramSyntax(syntax);
} catch (e) {
setError(e.message || 'Error');
} finally {
setLoading(false);
}
}


async function handleAIEdit(instruction) {
setLoading(true); setError(null);
try {
const { syntax } = await callApi('/api/edit-diagram', { engine, prompt: instruction, syntax: diagramSyntax });
setDiagramSyntax(syntax);
} catch (e) {
setError(e.message || 'Error');
} finally {
setLoading(false);
}
}


return (
<div style={{ maxWidth: 1400, margin: '0 auto' }}>
<h2 style={{ fontSize: 20, marginBottom: 8 }}>AI → {engine} Diagram</h2>


<div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16 }}>
<div>
<EngineSelector engine={engine} onChange={setEngine} />


<label style={{ display: 'block', fontWeight: 600, marginTop: 8 }}>Describe the diagram</label>
<textarea
value={prompt}
onChange={(e) => setPrompt(e.target.value)}
style={{ width: '100%', height: 90, padding: 8, border: '1px solid #d1d5db', borderRadius: 8 }}
/>


<div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
<button disabled={loading} onClick={handleGenerate} style={btn('blue')}>
{loading ? 'Generating…' : 'Generate diagram'}
</button>
}