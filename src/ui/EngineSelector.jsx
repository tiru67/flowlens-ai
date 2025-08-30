import React from 'react';


export default function EngineSelector({ engine, onChange }) {
return (
<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
<label style={{ fontWeight: 600 }}>Engine:</label>
<select value={engine} onChange={(e) => onChange(e.target.value)} style={{ padding: 6, borderRadius: 6 }}>
<option value="mermaid">Mermaid</option>
{/* Future: <option value="drawio">draw.io</option> */}
{/* Future: <option value="plantuml">PlantUML</option> */}
</select>
</div>
);
}