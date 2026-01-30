/**
 * Cards-Articles Parser
 *
 * Parses article cards with image, tag, title, description, and link.
 * Selector: .utility-link-content-block
 */

export default function parse(element, document) {
  const cells = [];

  // Find all article card items
  const container = element.closest('section') || element;
  const cards = container.querySelectorAll('.utility-link-content-block');

  cards.forEach((card) => {
    // Image cell
    const imageCell = document.createElement('div');
    const img = card.querySelector('img, picture img');
    if (img) {
      const imgElement = document.createElement('img');
      imgElement.src = img.src;
      imgElement.alt = img.alt || '';
      imageCell.appendChild(imgElement);
    }

    // Content cell
    const contentCell = document.createElement('div');

    // Tag/category
    const tag = card.querySelector('.tag, .category, [class*="tag"]');
    if (tag) {
      const tagP = document.createElement('p');
      tagP.innerHTML = `<em>${tag.textContent.trim()}</em>`;
      contentCell.appendChild(tagP);
    }

    // Read time
    const readTime = card.querySelector('.read-time, [class*="read-time"], .meta');
    if (readTime) {
      const timeP = document.createElement('p');
      timeP.textContent = readTime.textContent.trim();
      contentCell.appendChild(timeP);
    }

    // Title
    const title = card.querySelector('h2, h3, h4, .title, .heading');
    if (title) {
      const h = document.createElement('h3');
      h.innerHTML = `<strong>${title.textContent.trim()}</strong>`;
      contentCell.appendChild(h);
    }

    // Description
    const desc = card.querySelector('p:not(.tag):not(.read-time), .description');
    if (desc) {
      const p = document.createElement('p');
      p.textContent = desc.textContent.trim();
      contentCell.appendChild(p);
    }

    // Link
    const link = card.querySelector('a[href]');
    if (link) {
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.textContent.trim() || 'Read';
      contentCell.appendChild(a);
    }

    if (imageCell.hasChildNodes() || contentCell.hasChildNodes()) {
      cells.push([imageCell, contentCell]);
    }
  });

  return cells;
}
