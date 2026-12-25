/**
 * Markdown + Exact KaTeX Math + SVG Diagram + Interactive Lab Renderer
 * Protects LaTeX blocks ($$...$$ and $...$) before Marked parsing so underscores,
 * backslashes, and matrices render flawlessly via KaTeX.
 */

import katex from 'katex';
import { marked } from 'marked';
import { DIAGRAMS } from './diagrams.js';

marked.setOptions({
  gfm: true,
  breaks: false,
});

export function renderMarkdownWithMath(rawMd) {
  const mathTokens = [];
  let text = rawMd;

  // 1. Protect display math $$...$$ (multi-line supported)
  text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => {
    const idx = mathTokens.length;
    mathTokens.push({ expr: expr.trim(), display: true });
    return `\n\n@@MATH_TOKEN_${idx}@@\n\n`;
  });

  // 2. Protect inline math $...$ (avoid matching escaped \$ or currency)
  text = text.replace(/(?<!\\)\$(?!\$)([^\n$]+?)(?<!\\)\$/g, (_, expr) => {
    const idx = mathTokens.length;
    mathTokens.push({ expr: expr.trim(), display: false });
    return `@@MATH_TOKEN_${idx}@@`;
  });

  // 3. Protect diagram & lab placeholders before marked parses comments
  const blockTokens = [];
  text = text.replace(/<!--\s*DIAGRAM:\s*([a-zA-Z0-9_-]+)\s*-->/g, (_, id) => {
    const idx = blockTokens.length;
    blockTokens.push({ kind: 'diagram', id });
    return `\n\n@@BLOCK_TOKEN_${idx}@@\n\n`;
  });
  text = text.replace(/<!--\s*LAB:\s*([a-zA-Z0-9_-]+)\s*-->/g, (_, id) => {
    const idx = blockTokens.length;
    blockTokens.push({ kind: 'lab', id });
    return `\n\n@@BLOCK_TOKEN_${idx}@@\n\n`;
  });

  // 4. Parse Markdown to HTML
  let html = marked.parse(text);

  // Strip the top-level <h1> from prose since the chapter hero renders it cleanly
  html = html.replace(/<h1[^>]*>[\s\S]*?<\/h1>/, '');

  // 5. Restore KaTeX rendered math
  html = html.replace(/<p>\s*@@MATH_TOKEN_(\d+)@@\s*<\/p>/g, (_, i) => {
    const tok = mathTokens[Number(i)];
    return katex.renderToString(tok.expr, {
      displayMode: tok.display,
      throwOnError: false,
      strict: false,
    });
  });

  html = html.replace(/@@MATH_TOKEN_(\d+)@@/g, (_, i) => {
    const tok = mathTokens[Number(i)];
    return katex.renderToString(tok.expr, {
      displayMode: tok.display,
      throwOnError: false,
      strict: false,
    });
  });

  // 6. Restore Diagrams and Interactive Lab Mount Slots
  html = html.replace(/<p>\s*@@BLOCK_TOKEN_(\d+)@@\s*<\/p>|@@BLOCK_TOKEN_(\d+)@@/g, (_, i1, i2) => {
    const tok = blockTokens[Number(i1 ?? i2)];
    if (!tok) return '';
    if (tok.kind === 'diagram') {
      const diag = DIAGRAMS[tok.id];
      if (!diag) return '';
      return `
        <figure class="figure-block">
          <div class="figure-canvas">${diag.svg}</div>
          <figcaption class="figure-caption"><strong>Illustration</strong> ${diag.caption}</figcaption>
        </figure>
      `;
    }
    if (tok.kind === 'lab') {
      return `<div class="lab-mount" data-lab="${tok.id}"></div>`;
    }
    return '';
  });

  // 7. Wrap tables for clean horizontal scrolling
  html = html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>');

  // 8. Upgrade inline layer tags (`L1`, `L2`, `L3`, `L4`) to semantic badges
  html = html.replace(/<code>(L[1-4])<\/code>/g, (_, tag) => {
    const cls = tag.toLowerCase();
    return `<span class="ltag ${cls}">${tag}</span>`;
  });

  return html;
}
