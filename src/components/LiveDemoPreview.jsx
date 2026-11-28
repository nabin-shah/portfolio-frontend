import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Loader2, X } from 'lucide-react';
import './LiveDemoPreview.css';

/** Shared by all project cards; the URL continues to come from project data. */
export default function LiveDemoPreview({ url, title, className }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  function preview(event) {
    // Keep modifier-clicks and links inside a preview as ordinary new-tab links.
    if (url && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || window.self !== window.top)) return;
    event.preventDefault();
    setLoading(true);
    setOpen(true);
  }

  return <>
    {url ? <a ref={triggerRef} href={url} target="_blank" rel="noopener noreferrer"
      className={className} onClick={preview} aria-haspopup="dialog" aria-label={`Preview live demo of ${title}`}>
      <ExternalLink size={16} strokeWidth={1.8} /> Live Demo
    </a> : <button ref={triggerRef} type="button" className={`${className} demo-preview__trigger`} onClick={preview}
      aria-haspopup="dialog" aria-label={`Preview live demo of ${title} — coming soon`}>
      <ExternalLink size={16} strokeWidth={1.8} /> Live Demo
    </button>}
    {open && <dialog ref={dialogRef} className="demo-preview" aria-label={`Live preview: ${title}`}
      onCancel={(event) => { event.preventDefault(); setOpen(false); }}
      onClose={() => setOpen(false)}
      onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <div className="demo-preview__window">
        <header className="demo-preview__toolbar">
          <button type="button" className="demo-preview__close" onClick={() => setOpen(false)} aria-label="Close live preview" autoFocus><X size={17} /></button>
          <div className="demo-preview__heading"><span>QUICK LOOK / LIVE DEMO</span><h2>{title}</h2></div>
          {url && <a href={url} target="_blank" rel="noopener noreferrer" className="demo-preview__external"><span>Open in new tab</span><ExternalLink size={16} /></a>}
        </header>
        <div className="demo-preview__canvas">
          {url ? <>
            {loading && <div className="demo-preview__loading" role="status"><Loader2 size={18} /> Opening live preview…</div>}
            <iframe src={url} title={`${title} — interactive live demo`} onLoad={() => setLoading(false)}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads" referrerPolicy="strict-origin-when-cross-origin" />
          </> : <div className="demo-preview__empty"><ExternalLink size={28} strokeWidth={1} /><h3>Demo coming soon.</h3><p>A live preview of this project will be available here.</p></div>}
        </div>
        <footer className="demo-preview__footer"><span className="demo-preview__live">{url ? 'Interactive preview' : 'Coming soon'}</span>{url && <span>Preview unavailable? <a href={url} target="_blank" rel="noopener noreferrer">Open the website directly <ExternalLink size={12} /></a></span>}</footer>
      </div>
    </dialog>}
  </>;
}
