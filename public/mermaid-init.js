import mermaid from '/mermaid.esm.min.mjs';

mermaid.initialize({
  startOnLoad: false,
  securityLevel: 'strict',
  theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'neutral',
  flowchart: {
    htmlLabels: true,
    curve: 'basis',
    nodeSpacing: 24,
    rankSpacing: 36,
    padding: 10,
    useMaxWidth: true,
  },
  sequence: {
    useMaxWidth: true,
    wrap: true,
    actorMargin: 20,
    messageMargin: 22,
    diagramMarginX: 12,
    diagramMarginY: 12,
  },
});

let rendering = false;
let rerunRequested = false;

const renderDiagrams = async () => {
  if (rendering) {
    rerunRequested = true;
    return;
  }
  const blocks = [...document.querySelectorAll('pre[data-language="mermaid"]')];
  if (!blocks.length) return;

  rendering = true;
  try {
    const originals = new Map();
    for (const block of blocks) {
      // Astro's syntax highlighter wraps each source line in a span. Join
      // those line nodes explicitly so Mermaid receives real line breaks.
      const lines = [...block.querySelectorAll('.line, .ec-line')];
      const source = (lines.length
        ? lines.map((line) => line.textContent ?? '').join('\n')
        : block.querySelector('code')?.textContent ?? block.textContent ?? '').trim();
      if (!source) continue;

      const diagram = document.createElement('div');
      diagram.className = 'mermaid';
      diagram.dataset.source = source;
      diagram.textContent = source;
      const frame = block.closest('figure.frame, .expressive-code');
      const original = frame ?? block;
      originals.set(diagram, original.cloneNode(true));
      original.replaceWith(diagram);
    }

    const pending = [...document.querySelectorAll('.mermaid')].filter(
      (diagram) => diagram.dataset.rendered !== 'true',
    );
    if (!pending.length) return;

    try {
      await mermaid.run({ nodes: pending });
      pending.forEach((diagram) => {
        const svg = diagram.querySelector('svg');
        if (svg) {
          const viewBox = svg.viewBox?.baseVal;
          const width = viewBox?.width || Number.parseFloat(svg.getAttribute('width') || '0');
          const height = viewBox?.height || Number.parseFloat(svg.getAttribute('height') || '0');
          const availableWidth = Math.max(320, diagram.clientWidth - 32);
          svg.style.display = 'block';
          svg.style.visibility = 'visible';
          svg.style.flex = '0 0 auto';
          svg.style.maxWidth = '100%';
          if (width > 0) svg.style.width = `${Math.min(width, availableWidth)}px`;
          else svg.style.width = '100%';
          if (height > 0) svg.style.height = `${height}px`;
          else svg.style.height = 'auto';
          diagram.dataset.rendered = 'true';
          return;
        }
        const original = originals.get(diagram);
        if (original) diagram.replaceWith(original);
      });
    } catch (error) {
      pending.forEach((diagram) => {
        const original = originals.get(diagram);
        if (original) diagram.replaceWith(original);
      });
      console.error('Mermaid render error', error);
    }
  } catch (error) {
    console.error('Mermaid render error', error);
  } finally {
    rendering = false;
    if (rerunRequested) {
      rerunRequested = false;
      queueMicrotask(() => void renderDiagrams());
    }
  }
};

const scheduleRender = () => {
  void renderDiagrams();
  // Astro swaps the document body during client navigation. A second pass
  // catches code blocks added just after astro:page-load.
  requestAnimationFrame(() => void renderDiagrams());
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', scheduleRender, { once: true });
} else {
  scheduleRender();
}

document.addEventListener('astro:page-load', scheduleRender);

const observer = new MutationObserver(() => {
  if (document.querySelector('pre[data-language="mermaid"]')) scheduleRender();
});
observer.observe(document.documentElement, { childList: true, subtree: true });
