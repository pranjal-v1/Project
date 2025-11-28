// js/main.js
document.addEventListener('DOMContentLoaded', () => {
  const products = window.PRODUCTS || [];
  const container = document.getElementById('products');
  if (!container) return;

  container.innerHTML = products.map(p => `
    <article class="card">
      <img src="${p.image}" alt="${escapeHtml(p.title)}">
      <h3>${escapeHtml(p.title)}</h3>
      <div class="small">${escapeHtml(p.description)}</div>
      <div class="price">₹${p.price}</div>
      <div class="actions">
        <a class="btn" href="product.html?id=${p.id}">View</a>
        <button class="btn primary add-to-cart" data-id="${p.id}">Add to cart</button>
      </div>
    </article>
  `).join('');

  container.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', e => {
      const id = Number(e.currentTarget.dataset.id);
      addToCart(id);
    });
  });

  updateCartCount();
});

// simple cart helpers using localStorage
function addToCart(id) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const item = cart.find(i => Number(i.id) === Number(id));
  if (item) item.qty += 1;
  else cart.push({ id, qty: 1 });
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  alert('Added to cart');
}

function updateCartCount() {
  const el = document.getElementById('cart-count');
  if (!el) return;
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const total = cart.reduce((s, i) => s + Number(i.qty), 0);
  el.textContent = total;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
  );
}
