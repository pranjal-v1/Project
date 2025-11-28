// js/product.js
document.addEventListener('DOMContentLoaded', () => {
  const id = Number(new URL(location.href).searchParams.get('id'));
  const products = window.PRODUCTS || [];
  const p = products.find(x => Number(x.id) === id);
  const el = document.getElementById('product-detail');

  if (!el) return;
  if (!p) {
    el.innerHTML = '<p>Product not found. <a href="index.html">Back to list</a></p>';
    return;
  }

  el.innerHTML = `
    <img src="${p.image}" alt="${escapeHtml(p.title)}">
    <div>
      <h2>${escapeHtml(p.title)}</h2>
      <p class="small">${escapeHtml(p.description)}</p>
      <p class="price">₹${p.price}</p>
      <div style="margin-top:12px;display:flex;gap:8px;align-items:center">
        <button id="add" class="btn primary">Add to cart</button>
        <a class="btn" href="index.html">Back to list</a>
      </div>
    </div>
  `;

  document.getElementById('add').addEventListener('click', () => {
    addToCart(p.id);
    updateCartCount();
    alert('Added to cart');
  });

  updateCartCount();
});

function addToCart(id) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const item = cart.find(i => Number(i.id) === Number(id));
  if (item) item.qty += 1;
  else cart.push({ id, qty: 1 });
  localStorage.setItem('cart', JSON.stringify(cart));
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
