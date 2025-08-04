const list = document.getElementById('product-list');
const cart = JSON.parse(localStorage.getItem('cart') || '[]');

function updateCartCount() {
  document.getElementById('cart-count').textContent = cart.length;
}

function addToCart(product) {
  cart.push(product);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

products.forEach(product => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p><strong>Category:</strong> ${product.category}</p>
    <p>$${product.price}</p>
    <button>Add to Cart</button>
  `;
  card.querySelector('button').onclick = () => addToCart(product);
  list.appendChild(card);
});


updateCartCount();
