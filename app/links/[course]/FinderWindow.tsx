'use client';

import { useState } from 'react';
import { kitTree, type KitNode } from './kitTree';
import { DocumentIcon, FolderIcon } from './KitIcons';
import f from './finder.module.css';

// A light macOS Finder window in icon view, showing the real download. The top level shows the guide
// PDF next to the kit's contents (the ai-editing-kit folder "unpacked"), so the window looks full.
// Clicking a folder opens it, the back arrow and the path bar go up. Data: kitTree.ts (from the zip).

const ext = (name: string) => (name.includes('.') ? name.split('.').pop()!.toLowerCase() : '');

function FileIcon({ name }: { name: string }) {
  const e = ext(name);
  if (e === 'pdf') {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={f.pdfIcon} src="/video-editing/cover-icon.jpg" alt="" />;
  }
  return <DocumentIcon extension={e} className={f.fileIcon} />;
}

const SIDEBAR = ['AirDrop', 'Recents', 'Applications', 'Desktop', 'Documents', 'Downloads'];
const ROOT = 'AI Editing System';
const TOP: KitNode[] = [
  ...kitTree.filter((n) => !n.c),
  ...kitTree.filter((n) => n.c).flatMap((n) => n.c ?? []),
];

export default function FinderWindow() {
  // Path of opened folder names below the root.
  const [path, setPath] = useState<string[]>([]);
  const items = path.reduce<KitNode[]>((nodes, name) => nodes.find((n) => n.n === name)?.c ?? [], TOP);
  const title = path.length ? path[path.length - 1] : ROOT;
  const crumbs = ['Downloads', ROOT, ...path];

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
          <span className={f.nav}>
            <button
              type="button"
              className={f.navBtn}
              disabled={!path.length}
              onClick={() => setPath((p) => p.slice(0, -1))}
              aria-label="Back"
            >
              <svg viewBox="0 0 16 16" aria-hidden>
                <path d="M10 3.5L5.5 8l4.5 4.5" />
              </svg>
            </button>
            <svg viewBox="0 0 16 16" className={f.navOff} aria-hidden>
              <path d="M6 3.5L10.5 8 6 12.5" />
            </svg>
          </span>
          <span className={f.title}>{title}</span>
          <span className={f.views} aria-hidden>
            <svg viewBox="0 0 16 16" className={f.viewOn}>
              <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" />
              <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" />
              <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" />
              <rect x="9" y="9" width="4.5" height="4.5" rx="1" />
            </svg>
            <svg viewBox="0 0 16 16">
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

        <ul className={f.grid}>
          {items.map((node) => (
            <li key={node.n}>
              {node.c ? (
                <button type="button" className={f.item} onClick={() => setPath((p) => [...p, node.n])}>
                  <span className={f.iconBox}>
                    <FolderIcon className={f.folderIcon} />
                  </span>
                  <span className={f.label}>{node.n}</span>
                </button>
              ) : (
                <div className={f.item}>
                  <span className={f.iconBox}>
                    <FileIcon name={node.n} />
                  </span>
                  <span className={f.label}>{node.n}</span>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className={f.path}>
          {crumbs.map((c, i) => (
            <span key={i} className={f.crumb}>
              {i > 0 && <span className={f.pathSep}>›</span>}
              <button
                type="button"
                className={f.crumbBtn}
                disabled={i === 0 || i === crumbs.length - 1}
                onClick={() => setPath((p) => p.slice(0, i - 1))}
              >
                <FolderIcon className={f.crumbIcon} />
                {c}
              </button>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
