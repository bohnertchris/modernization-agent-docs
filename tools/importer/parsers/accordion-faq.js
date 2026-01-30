/**
 * Accordion-FAQ Parser
 *
 * Parses expandable accordion items with questions and answers.
 * Selector: .accordion.transparent-accordion
 */

export default function parse(element, document) {
  const cells = [];

  // Find accordion container
  const container = element.closest('.accordion') || element;

  // Get all accordion items (dropdowns)
  const items = container.querySelectorAll('.w-dropdown, .accordion-item, [class*="accordion"]');

  items.forEach((item) => {
    const questionCell = document.createElement('div');
    const answerCell = document.createElement('div');

    // Find question/title (usually in toggle element)
    const toggle = item.querySelector('.w-dropdown-toggle, .accordion-toggle, .accordion-header, summary');
    if (toggle) {
      const questionText = toggle.textContent.trim();
      questionCell.textContent = questionText;
    }

    // Find answer/content (usually in dropdown list or content area)
    const content = item.querySelector('.w-dropdown-list, .accordion-content, .accordion-body, .dropdown-content');
    if (content) {
      // Get paragraphs from content
      const paragraphs = content.querySelectorAll('p');
      if (paragraphs.length > 0) {
        paragraphs.forEach((p) => {
          const pElement = document.createElement('p');
          pElement.textContent = p.textContent.trim();
          answerCell.appendChild(pElement);
        });
      } else {
        // Fallback to text content
        const p = document.createElement('p');
        p.textContent = content.textContent.trim();
        answerCell.appendChild(p);
      }
    }

    if (questionCell.textContent || answerCell.hasChildNodes()) {
      cells.push([questionCell, answerCell]);
    }
  });

  return cells;
}
