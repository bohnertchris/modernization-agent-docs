/**
 * Columns-Images Parser
 *
 * Parses side-by-side image layouts from the hero section.
 * Selector: header.section.secondary-section .flex-layout.desktop-2-column picture
 */

export default function parse(element, document) {
  const cells = [];

  // Find all pictures in the columns layout
  const container = element.closest('.flex-layout.desktop-2-column') || element;
  const pictures = container.querySelectorAll('picture');

  if (pictures.length >= 2) {
    // Create a row with both images
    const row = [];

    pictures.forEach((picture) => {
      const img = picture.querySelector('img');
      if (img) {
        const imgElement = document.createElement('img');
        imgElement.src = img.src;
        imgElement.alt = img.alt || '';
        row.push(imgElement);
      }
    });

    if (row.length > 0) {
      cells.push(row);
    }
  }

  return cells;
}
