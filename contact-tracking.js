// Contact intent only: opening LINE is not proof that a message was sent.
(() => {
  if (location.hostname !== 'www.tangerine2.tw' || window.__contactTrackingReady) return;
  window.__contactTrackingReady = true;
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link || typeof window.gtag !== 'function') return;
    const url = new URL(link.href, location.href);
    let name, method;
    if (url.hostname === 'lin.ee' && url.pathname === '/qrXVp1U') {
      name = 'line_click'; method = 'line';
    } else if (url.protocol === 'tel:') {
      name = 'phone_click'; method = 'phone';
    } else if (url.hostname === 'www.google.com' && url.pathname.startsWith('/maps/')) {
      name = 'directions_click'; method = 'maps';
    } else return;
    const section = link.closest('section');
    const placement = link.classList.contains('line-float') ? 'floating_button'
      : link.closest('footer') ? 'footer'
      : link.closest('.mobile-dock') ? 'mobile_dock'
      : section?.id || (section?.classList.contains('order-section') ? 'gift_inquiry' : 'content');
    gtag('event', name, {
      send_to: 'G-5RDDX1PXST',
      contact_method: method,
      page_type: location.pathname.startsWith('/oranges') ? 'gift_page' : 'restaurant',
      cta_location: placement,
      product_id: link.dataset.productId || 'not_specified',
      transport_type: 'beacon'
    });
  });
})();
