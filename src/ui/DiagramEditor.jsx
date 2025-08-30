import React from 'react';


export default function DiagramEditor({ syntax, onChange }) {
return (
<div>
<label style={{ display: 'block', fontWeight: 600 }}>Diagram syntax (editable)</label>
<textarea
value={syntax}
onChange={(e) => onChange(e.target.value)}
style={{ width: '100%', height: 360, padding: 8, border: '1px solid #d1d5db', borderRadius: 8, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace', fontSize: 13 }}
/>
<p style={{ color: '#6b7280', fontSize: 12, marginTop: 6 }}>Tip: Edit and the preview updates live. Keep the syntax valid for the chosen engine.</p>
</div>
);
}