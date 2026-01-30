/**
 * WKND Trendsetters Site Cleanup Transformer
 *
 * Removes site-wide elements that should not be imported:
 * - Navigation header
 * - Footer
 * - Scripts and styles
 * - Cookie banners and popups
 */

export default function transform(document) {
  // Remove navigation/header elements
  const navElements = document.querySelectorAll('nav, .navbar, .navigation, .site-header');
  navElements.forEach(el => el.remove());

  // Remove footer elements
  const footerElements = document.querySelectorAll('footer, .footer, .site-footer');
  footerElements.forEach(el => el.remove());

  // Remove scripts and styles (already cleaned but ensure removal)
  const scriptsAndStyles = document.querySelectorAll('script, style, link[rel="stylesheet"]');
  scriptsAndStyles.forEach(el => el.remove());

  // Remove cookie banners and popups
  const popups = document.querySelectorAll('.cookie-banner, .popup, .modal, [class*="cookie"], [class*="consent"]');
  popups.forEach(el => el.remove());

  // Remove hidden elements
  const hiddenElements = document.querySelectorAll('[style*="display: none"], [style*="visibility: hidden"], .hidden');
  hiddenElements.forEach(el => el.remove());

  // Remove empty divs that may remain after cleanup
  const emptyDivs = document.querySelectorAll('div:empty');
  emptyDivs.forEach(el => {
    if (!el.querySelector('img, picture, video, iframe')) {
      el.remove();
    }
  });

  // Clean up Webflow-specific attributes
  const webflowElements = document.querySelectorAll('[data-wf-domain], [data-wf-page], [data-wf-site]');
  webflowElements.forEach(el => {
    el.removeAttribute('data-wf-domain');
    el.removeAttribute('data-wf-page');
    el.removeAttribute('data-wf-site');
  });

  return document;
}
