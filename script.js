const menu = [
  { id: 'bowl', name: 'Harvest bowl', description: 'Roasted veg, avocado, grains and tahini.', price: 289, emoji: '🥗' },
  { id: 'pizza', name: 'Garden pizza', description: 'Tomato, basil, mozzarella and bright greens.', price: 349, emoji: '🍕' },
  { id: 'burger', name: 'Crispy stack', description: 'Golden chicken, slaw and house pickles.', price: 269, emoji: '🍔' }
];

const cart = [];
const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const grid = document.querySelector('#menu-grid');
const cartPanel = document.querySelector('#cart-panel');
const backdrop = document.querySelector('#backdrop');

grid.innerHTML = menu.map(item => `<article class="food-card"><div class="food-art">${item.emoji}</div><div class="food-info"><h3>${item.name}</h3><p>${item.description}</p><div class="food-bottom"><strong>${money.format(item.price)}</strong><button class="add-button" data-id="${item.id}" type="button" aria-label="Add ${item.name} to cart">+</button></div></div></article>`).join('');
grid.addEventListener('click', event => { const button = event.target.closest('[data-id]'); if (button) addToCart(button.dataset.id); });

function addToCart(id) { const item = menu.find(food => food.id === id); const existing = cart.find(food => food.id === id); existing ? existing.quantity++ : cart.push({ ...item, quantity: 1 }); renderCart(); showToast(`${item.name} added to your cart`); }
function renderCart() { const items = document.querySelector('#cart-items'); const count = cart.reduce((sum, item) => sum + item.quantity, 0); const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0); document.querySelector('#cart-count').textContent = count; document.querySelector('#cart-total').textContent = money.format(total); document.querySelector('#checkout').disabled = !cart.length; items.innerHTML = cart.length ? cart.map(item => `<div class="cart-item"><span class="emoji">${item.emoji}</span><div><b>${item.name} × ${item.quantity}</b><small>${money.format(item.price * item.quantity)}</small></div><button class="remove" data-remove="${item.id}" type="button" aria-label="Remove ${item.name}">Remove</button></div>`).join('') : '<p class="empty-state">Your cart is waiting for something delicious.</p>'; }
document.querySelector('#cart-items').addEventListener('click', event => { const button = event.target.closest('[data-remove]'); if (!button) return; const index = cart.findIndex(item => item.id === button.dataset.remove); cart.splice(index, 1); renderCart(); });
function setCart(open) { cartPanel.classList.toggle('open', open); backdrop.classList.toggle('show', open); cartPanel.setAttribute('aria-hidden', String(!open)); document.querySelector('#cart-toggle').setAttribute('aria-expanded', String(open)); }
document.querySelector('#cart-toggle').addEventListener('click', () => setCart(true)); document.querySelector('#cart-close').addEventListener('click', () => setCart(false)); backdrop.addEventListener('click', () => setCart(false));
document.querySelector('#checkout').addEventListener('click', () => { cart.length = 0; renderCart(); setCart(false); showToast('Order placed - we are getting started!'); });
let toastTimer; function showToast(message) { const toast = document.querySelector('#toast'); toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2800); }
renderCart();
