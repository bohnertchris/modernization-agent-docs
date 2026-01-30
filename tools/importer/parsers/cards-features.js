/**
 * Cards-Features Parser
 *
 * Parses feature grid items with icons and text descriptions.
 * Selector: .flex-horizontal.flex-gap-xxs .flex-horizontal-child
 */

export default function parse(element, document) {
  const cells = [];

  // Find the container with all feature items
  const container = element.closest('.flex-horizontal.flex-gap-xxs') || element;
  const items = container.querySelectorAll('.flex-horizontal-child');

  items.forEach((item) => {
    // Find the icon/image
    const icon = item.querySelector('img, svg, picture');
    const iconCell = document.createElement('div');

    if (icon) {
      if (icon.tagName === 'IMG') {
        const img = document.createElement('img');
        img.src = icon.src;
        img.alt = icon.alt || 'icon';
        iconCell.appendChild(img);
      } else if (icon.tagName === 'PICTURE') {
        const img = icon.querySelector('img');
        if (img) {
          const imgElement = document.createElement('img');
          imgElement.src = img.src;
          imgElement.alt = img.alt || 'icon';
          iconCell.appendChild(imgElement);
        }
      }
    }

    // Find the text content
    const textCell = document.createElement('div');
    const textContent = item.querySelector('p, .text-content, .description');

    if (textContent) {
      const p = document.createElement('p');
      p.textContent = textContent.textContent.trim();
      textCell.appendChild(p);
    }

    // Add row with icon and text
    if (iconCell.hasChildNodes() || textCell.hasChildNodes()) {
      cells.push([iconCell, textCell]);
    }
  });

  return cells;
}
