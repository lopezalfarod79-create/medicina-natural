
let cart = [];
const shipping = 60;

function addToCart(name, price){
  let item = cart.find(p => p.name === name);
  if(item){ item.qty++; }
  else{ cart.push({name, price, qty:1}); }
  updateCart();
  openCart();
}

function openCart(){
  document.getElementById('cart').classList.add('active');
  document.getElementById('overlay').classList.add('active');
}

function closeCart(){
  document.getElementById('cart').classList.remove('active');
  document.getElementById('overlay').classList.remove('active');
}

function updateCart(){
  let box = document.getElementById('cartItems');
  let count = document.getElementById('cartCount');
  let subtotalText = document.getElementById('subtotal');
  let totalText = document.getElementById('total');
  box.innerHTML = '';
  let subtotal = 0;
  let qty = 0;

  if(cart.length === 0){
    box.innerHTML = "<p style='text-align:center;color:#5b6f78;margin-top:30px'>El carrito está vacío.</p>";
  }

  cart.forEach((p, i) => {
    subtotal += p.price * p.qty;
    qty += p.qty;
    box.innerHTML += `
    <div class="item">
      <h4>${p.name}</h4>
      <p>L ${p.price} x ${p.qty}</p>
      <button onclick="minus(${i})">-</button>
      <button onclick="plus(${i})">+</button>
      <button onclick="removeItem(${i})">Quitar</button>
    </div>`;
  });

  count.textContent = qty;
  subtotalText.textContent = 'L ' + subtotal;
  totalText.textContent = subtotal > 0 ? 'L ' + (subtotal + shipping) : 'L 0';
}

function plus(i){ cart[i].qty++; updateCart(); }
function minus(i){ cart[i].qty--; if(cart[i].qty <= 0){ cart.splice(i,1); } updateCart(); }
function removeItem(i){ cart.splice(i,1); updateCart(); }
function clearCart(){ cart = []; updateCart(); }

function finishOrder(){
  if(cart.length === 0){
    alert('El carrito está vacío.');
    return;
  }
  let subtotal = 0;
  let html = '';
  cart.forEach(p => {
    subtotal += p.price * p.qty;
    html += `<p>${p.name} x${p.qty} - <b>L ${p.price * p.qty}</b></p>`;
  });
  html += `<hr><p>Envío: <b>L ${shipping}</b></p>`;
  html += `<h3>Total: L ${subtotal + shipping}</h3>`;
  html += `<p>Gracias por comprar en Todo Natural.</p>`;
  document.getElementById('invoiceDetails').innerHTML = html;
  document.getElementById('invoice').classList.add('active');
  clearCart();
  closeCart();
}

function closeInvoice(){
  document.getElementById('invoice').classList.remove('active');
}

function filterProducts(){
  let text = document.getElementById('searchInput').value.toLowerCase();
  document.querySelectorAll('.product-card').forEach(card => {
    card.style.display = card.dataset.name.includes(text) ? 'block' : 'none';
  });
}

function sendMessage(){
  alert('Mensaje enviado correctamente. Todo Natural se pondrá en contacto contigo.');
}

updateCart();
