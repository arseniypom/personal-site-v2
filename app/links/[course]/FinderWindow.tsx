'use client';

import { useState } from 'react';
import { kitTree, type KitNode } from './kitTree';
import f from './finder.module.css';

// A light macOS Finder window in list view, showing the real download: the PDF and the kit.
// Folders open and close like in Finder. Data: kitTree.ts (generated from the kit folder).

const KINDS: Record<string, string> = {
  pdf: 'PDF document',
  md: 'Markdown',
  py: 'Python script',
  html: 'HTML document',
  json: 'JSON',
  mjs: 'JavaScript',
  ts: 'TypeScript',
  tsx: 'TypeScript',
  png: 'PNG image',
  jpg: 'JPEG image',
  svg: 'SVG image',
  mp4: 'MPEG-4 movie',
  ttf: 'TrueType font',
  txt: 'Plain text',
};
const ext = (name: string) => name.split('.').pop()!.toLowerCase();
const kindOf = (n: KitNode) => (n.c ? 'Folder' : (KINDS[ext(n.n)] ?? 'Document'));

const FolderIcon = () => (
  <svg className={f.icon} viewBox="0 0 20 16" aria-hidden>
    <path d="M1 3.2C1 2 2 1 3.2 1h4.2c.6 0 1.1.2 1.5.6L10.3 3h6.5C18 3 19 4 19 5.2V13a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z" fill="#3f9be8" />
    <path d="M1 5.7C1 4.8 1.7 4 2.6 4h14.8c.9 0 1.6.8 1.6 1.7V13a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z" fill="#74bdf7" />
  </svg>
);

function FileIcon({ name }: { name: string }) {
  const e = ext(name);
  if (e === 'pdf') {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={f.pdfIcon} src="/video-editing/cover-icon.jpg" alt="" />;
  }
  const lines = e === 'md' || e === 'txt';
  return (
    <svg className={f.icon} viewBox="0 0 20 20" aria-hidden>
      <path d="M4.5 1.5h7.5l4 4v12a1 1 0 0 1-1 1h-10.5a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1z" fill="#fff" stroke="#c9c6c2" />
      <path d="M12 1.5v3a1 1 0 0 0 1 1h3" fill="none" stroke="#c9c6c2" />
      {lines ? (
        <path d="M6.5 9h7M6.5 11.5h7M6.5 14h5" stroke="#d6d3cf" strokeWidth="1" />
      ) : (
        <text x="10" y="14.6" textAnchor="middle" fontSize="4.6" fontWeight="700" fill="#8f8780">
          {e.toUpperCase().slice(0, 4)}
        </text>
      )}
    </svg>
  );
}

const Chevron = ({ open }: { open: boolean }) => (
  <svg className={`${f.chev} ${open ? f.chevOpen : ''}`} viewBox="0 0 10 10" aria-hidden>
    <path d="M3.5 2l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type Row = { node: KitNode; path: string; depth: number };
function visibleRows(nodes: KitNode[], open: Set<string>, depth = 0, prefix = ''): Row[] {
  return nodes.flatMap((node) => {
    const path = prefix + node.n;
    const row = { node, path, depth };
    return node.c && open.has(path) ? [row, ...visibleRows(node.c, open, depth + 1, path + '/')] : [row];
  });
}

const SIDEBAR = ['AirDrop', 'Recents', 'Applications', 'Desktop', 'Documents', 'Downloads'];

export default function FinderWindow() {
  const [open, setOpen] = useState(() => new Set(['ai-editing-kit', 'ai-editing-kit/style']));
  const toggle = (path: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
  const rows = visibleRows(kitTree, open);

  return (
    <div className={f.window} aria-label="Contents of the download: AI Editing System folder">
      <aside className={f.sidebar} aria-hidden>
        <div className={f.lights}>
          <i style={{ background: '#ff5f57' }} />
          <i style={{ background: '#febc2e' }} />
          <i style={{ background: '#28c840' }} />
        </div>
        <p className={f.sideHead}>Favorites</p>
        <ul className={f.sideList}>
          {SIDEBAR.map((s) => (
            <li key={s} className={s === 'Downloads' ? f.sideActive : undefined}>
              <span className={f.sideDot} />
              {s}
            </li>
          ))}
        </ul>
      </aside>

      <div className={f.body}>
        <div className={f.toolbar}>
          <div className={`${f.lights} ${f.lightsMobile}`} aria-hidden>
            <i style={{ background: '#ff5f57' }} />
            <i style={{ background: '#febc2e' }} />
            <i style={{ background: '#28c840' }} />
          </div>
          <span className={f.nav} aria-hidden>
            <svg viewBox="0 0 16 16">
              <path d="M10 3.5L5.5 8l4.5 4.5" />
            </svg>
            <svg viewBox="0 0 16 16" className={f.navOff}>
              <path d="M6 3.5L10.5 8 6 12.5" />
            </svg>
          </span>
          <span className={f.title}>AI Editing System</span>
          <span className={f.views} aria-hidden>
            <svg viewBox="0 0 16 16">
              <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" />
              <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" />
              <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" />
              <rect x="9" y="9" width="4.5" height="4.5" rx="1" />
            </svg>
            <svg viewBox="0 0 16 16" className={f.viewOn}>
              <path d="M2.5 4h11M2.5 8h11M2.5 12h11" />
            </svg>
            <svg viewBox="0 0 16 16">
              <rect x="2.5" y="2.5" width="11" height="11" rx="1.5" />
              <path d="M6.2 2.5v11M9.8 2.5v11" />
            </svg>
          </span>
          <svg className={f.search} viewBox="0 0 16 16" aria-hidden>
            <circle cx="7" cy="7" r="4.25" />
            <path d="M10.2 10.2l3.3 3.3" />
          </svg>
        </div>

        <div className={f.head} aria-hidden>
          <span>Name</span>
          <span className={f.size}>Size</span>
          <span className={f.kind}>Kind</span>
        </div>

        <ul className={f.list} role="tree">
          {rows.map(({ node, path, depth }) => {
            const isOpen = open.has(path);
            const name = (
              <span className={f.name} style={{ paddingLeft: depth * 18 }}>
                <span className={f.chevSlot}>{node.c && <Chevron open={isOpen} />}</span>
                {node.c ? <FolderIcon /> : <FileIcon name={node.n} />}
                <span className={f.label}>{node.n}</span>
              </span>
            );
            const cells = (
              <>
                {name}
                <span className={f.size}>{node.s ?? '--'}</span>
                <span className={f.kind}>{kindOf(node)}</span>
              </>
            );
            return (
              <li key={path} role="treeitem" aria-expanded={node.c ? isOpen : undefined}>
                {node.c ? (
                  <button type="button" className={f.row} onClick={() => toggle(path)}>
                    {cells}
                  </button>
                ) : (
                  <div className={f.row}>{cells}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className={f.path} aria-hidden>
          <FolderIcon />
          Downloads
          <span className={f.pathSep}>›</span>
          <FolderIcon />
          AI Editing System
        </div>
      </div>
    </div>
  );
}
