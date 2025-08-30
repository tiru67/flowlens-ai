import React from 'react';
import AIDiagramPanel from './AIDiagramPanel.jsx';


export default function App() {
    return (
        <div style={{ fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica, Arial' }}>
            <header style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb' }}>
                <h1 style={{ fontSize: 22, margin: 0 }}>FlowLens AI — Your AI diagram assistant for Jira & Confluence</h1>
            </header>
            <main style={{ padding: 16 }}>
                <AIDiagramPanel />
            </main>
        </div>
    );
}