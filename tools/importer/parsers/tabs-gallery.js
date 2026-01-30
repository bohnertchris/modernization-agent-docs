/**
 * Tabs-Gallery Parser
 *
 * Parses tabbed content with tab labels and panel content (heading + image).
 * Selector: .w-tabs
 */

export default function parse(element, document) {
  const cells = [];

  // Find tabs container
  const container = element.closest('.w-tabs') || element;

  // Get tab links
  const tabLinks = container.querySelectorAll('.w-tab-link');
  // Get tab panes
  const tabPanes = container.querySelectorAll('.w-tab-pane');

  tabLinks.forEach((tabLink, index) => {
    const labelCell = document.createElement('div');
    const contentCell = document.createElement('div');

    // Tab label
    const label = tabLink.textContent.trim();
    labelCell.textContent = label;

    // Tab content from corresponding pane
    const pane = tabPanes[index];
    if (pane) {
      // Heading in pane
      const heading = pane.querySelector('h1, h2, h3, h4, h5, h6');
      if (heading) {
        const h = document.createElement('h2');
        h.textContent = heading.textContent.trim();
        contentCell.appendChild(h);
      }

      // Image in pane
      const img = pane.querySelector('img, picture img');
      if (img) {
        const imgElement = document.createElement('img');
        imgElement.src = img.src;
        imgElement.alt = img.alt || '';
        contentCell.appendChild(imgElement);
      }
    }

    if (labelCell.textContent || contentCell.hasChildNodes()) {
      cells.push([labelCell, contentCell]);
    }
  });

  return cells;
}
