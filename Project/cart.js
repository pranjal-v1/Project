// js/cart.js
document.addEventListener('DOMContentLoaded', () => {
  const cartEl = document.getElementById('cart');
  if (!cartEl) return;
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  updateCartCount();

  if (cart.length === 0) {
    cartEl.innerHTML = '<p>Your cart is empty. <a href="index.html">Shop now</a></p>';
    return;
  }

  const products = window.PRODUCTS || [];
  let total = 0;
  let html = '';
  cart.forEach(ci => {
    const p = products.find(x => Number(x.id) === Number(ci.id));
    if (!p) return;
    const subtotal = p.price * ci.qty;
    total += subtotal;
    html += `
      <div class="cart-item" data-id="${p.id}">
        <img src="${p.image}" alt="${escapeHtml(p.title)}">
        <div style="flex:1">
          <h3 style="margin:0">${escapeHtml(p.title)}</h3>
          <div class="small">₹${p.price} each</div>
          <div class="qty-controls" style="margin-top:8px">
            <button class="btn dec" data-id="${p.id}">-</button>
            <span class="small">Qty: <span class="qty">${ci.qty}</span></span>
            <button class="btn inc" data-id="${p.id}">+</button>
            <button class="btn remove" data-id="${p.id}" style="margin-left:12px">Remove</button>
          </div>
        </div>
        <div style="min-width:90px;text-align:right">₹${subtotal}</div>
      </div>
    `;
  });

  html += `<div class="cart" style="margin-top:12px"><h3>Total: ₹${total}</h3>
           <button id="checkout" class="btn primary">Checkout</button></div>`;

  cartEl.innerHTML = html;

  cartEl.querySelectorAll('.inc').forEach(b => b.addEventListener('click', e => {
    changeQty(Number(e.currentTarget.dataset.id), +1);
  }));
  cartEl.querySelectorAll('.dec').forEach(b => b.addEventListener('click', e => {
    changeQty(Number(e.currentTarget.dataset.id), -1);
  }));
  cartEl.querySelectorAll('.remove').forEach(b => b.addEventListener('click', e => {
    removeItem(Number(e.currentTarget.dataset.id));
  }));

  const checkout = document.getElementById('checkout');
  if (checkout) checkout.addEventListener('click', () => alert('Demo checkout — no payment integrated.'));
});

function changeQty(id, delta) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const idx = cart.findIndex(i => Number(i.id) === Number(id));
  if (idx === -1) return;
  cart[idx].qty = Number(cart[idx].qty) + Number(delta);
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  location.reload();
}

function removeItem(id) {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart = cart.filter(i => Number(i.id) !== Number(id));
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  location.reload();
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
