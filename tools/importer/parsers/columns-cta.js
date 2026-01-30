/**
 * Columns-CTA Parser
 *
 * Parses two-column layouts with heading/text on left and buttons on right.
 * Selector: .grid-layout.desktop-4-column .grid-cell:has(.eyebrow-text)
 */

export default function parse(element, document) {
  const cells = [];

  // Find the grid container
  const container = element.closest('.grid-layout.desktop-4-column') || element;
  const gridCells = container.querySelectorAll('.grid-cell');

  const leftCell = document.createElement('div');
  const rightCell = document.createElement('div');

  gridCells.forEach((cell, index) => {
    // Check for eyebrow text
    const eyebrow = cell.querySelector('.eyebrow-text, .eyebrow');
    if (eyebrow) {
      const p = document.createElement('p');
      p.textContent = eyebrow.textContent.trim();
      leftCell.appendChild(p);
    }

    // Check for heading
    const heading = cell.querySelector('h1, h2, h3, h4, h5, h6');
    if (heading) {
      const h = document.createElement(heading.tagName);
      h.textContent = heading.textContent.trim();
      leftCell.appendChild(h);
    }

    // Check for paragraph text
    const paragraph = cell.querySelector('p:not(.eyebrow-text):not(.eyebrow)');
    if (paragraph) {
      const p = document.createElement('p');
      p.textContent = paragraph.textContent.trim();
      leftCell.appendChild(p);
    }

    // Check for buttons/links
    const buttons = cell.querySelectorAll('a.button, a.btn, .button-wrapper a, a[class*="button"]');
    buttons.forEach((btn) => {
      const a = document.createElement('a');
      a.href = btn.href;
      a.textContent = btn.textContent.trim();
      rightCell.appendChild(a);
    });
  });

  if (leftCell.hasChildNodes() || rightCell.hasChildNodes()) {
    cells.push([leftCell, rightCell]);
  }

  return cells;
}
