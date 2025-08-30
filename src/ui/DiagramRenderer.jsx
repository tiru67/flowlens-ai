import React, { useEffect, useRef } from 'react';


export default function DiagramRenderer({ engine, syntax }) {
const ref = useRef(null);


useEffect(() => {
if (engine === 'mermaid') {
renderMermaid(ref.current, syntax);
} else if (engine === 'drawio') {
renderUnsupported(ref.current, 'draw.io rendering not yet implemented');
} else if (engine === 'plantuml') {
renderUnsupported(ref.current, 'PlantUML rendering not yet implemented');
}
}, [engine, syntax]);


return (
<div>
<label style={{ display: 'block', fontWeight: 600 }}>Live preview</label>
<div style={{ marginTop: 6, padding: 12, border: '1px solid #d1d5db', borderRadius: 8, minHeight: 360, overflow: 'auto', background: '#fff' }}>
<div ref={ref} />
</div>
</div>
);
}


function renderUnsupported(el, msg) {
if (!el) return;
el.innerHTML = `<div style="color:#b45309">${msg}</div>`;
}


async function ensureMermaid() {
if (typeof window === 'undefined') return;
if (window.mermaid) return;
await new Promise((resolve) => {
const s = document.createElement('script');
s.src = 'https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js';
s.onload = resolve;
document.body.appendChild(s);
});
window.mermaid.initialize({ startOnLoad: false, theme: 'default' });
}


async function renderMermaid(el, code) {
if (!el) return;
await ensureMermaid();
try {
const id = 'm-' + Math.random().toString(36).slice(2);
window.mermaid.mermaidAPI.render(id, code, (svg) => { el.innerHTML = svg; });
} catch (e) {
el.innerHTML = `<pre style="color:red">Mermaid render error: ${e?.message || e}</pre>`;
}
}