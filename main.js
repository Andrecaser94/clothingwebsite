const products = [
    {
        id: 1,
        title: "Dress Marrakechi",
        category: "women",
        price: 599.00,
        image: "marrakechi.jpg"
    },
    {
        id: 2,
        title: "Dress Medina",
        category: "women",
        price: 699.00,
        image: "medina.jpg"
    },
    {
        id: 3,
        title: "Fes Jacket",
        category: "women",
        price: 499.00,
        image: "FesJacket.jpg"
    },
    {
        id: 4,
        title: "Dress Hamman",
        category: "women",
        price: 499.00,
        image: "Hammam.jpg"
    },
    {
        id: 5,
        title: "Dress Dalia",
        category: "women",
        price: 699.00,
        image: "Dalia.jpg"
    },
    {
        id: 6,
        title: "Dress pattern",
        category: "patterns",
        price: 99.00,
        image: "pattern.jpeg"
    }
];


let cart = [];
let currentPaymentMethod = 'credit';

function renderProducts(productToRender = products) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = productToRender.map(product => `<div class="product-card" data-category="${product.category}">
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</p>
                <div class="product-price">${product.price}</div>
                <button class="add-to-cart" onclick="addToCart('${product.id}', event)">Add to Cart</button>
            </div>
        </div>`
    ).join(' ');
}

function filterProducts(category, evt) {
    const ev = evt;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    if (ev && ev.target) ev.target.classList.add('active');

    //filtering the productos

    const filtered = category === 'all' ? products : products.filter(p => p.category === category);
    renderProducts(filtered);
}

function addToCart(productId, evtOrBtn) {
    const id = Number(productId);
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (!product) return;

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    renderCart();

    // evtOrBtn may be the event (from inline handler) or a button element
    let button = (evtOrBtn && evtOrBtn.target) ? evtOrBtn.target : evtOrBtn;
    if (button && button.closest) {
        button = button.closest('button') || button;
    }
    if (button) {
        const originalText = button.textContent;
        button.innerHTML = '<i class="fa-solid fa-check"></i> Added!';
        button.style.background = '#34c759';
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '#000';
        }, 1000);
    }
}

function removeFromCart(productId) {
    const id = Number(productId);
    cart = cart.filter(item => item.id !== id);
    updateCartCount();
    renderCart();
}

function updateQuantity(productId, change) {
    const id = Number(productId);
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateCartCount();
            renderCart();
        }
    }
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElem = document.getElementById('cart-count') || document.getElementById('cartCount') || document.querySelector('.cart-count');
    if (cartCountElem) {
        cartCountElem.textContent = count;
    }
}

function renderCart() {
    const cartItems = document.getElementById('cartItems')
    const cartTotal = document.getElementById('cartTotal')

    if (cart.length === 0) {
        cartItems.innerHTML = `
        <div class="empty-cart">
                    <div class="empty-cart-icon">
                        <i class="fa-solid fa-cart-shopping"></i>
                    </div>
                    <p>Your cart is empty</p>
                </div>
        `;
        cartTotal.style.display = 'none';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
          <div class="cart-item">
                <img src="${item.image}" alt="${item.title}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${(item.price * item.quantity).toFixed(2)}</div>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity('${item.id}', -1)"><i class="fa-solid fa-minus"></i></button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity('${item.id}', 1)"><i class="fa-solid fa-plus"></i></button>
                    </div>
                </div>
            </div>
        `).join(' ');

        const total = cart.reduce ((sum, item) => sum + (item.price * item.quantity), 0)
        document.getElementById('totalPrice').textContent = `Total: ${total.toFixed(2)}`;
        document.getElementById('checkoutTotal').textContent = `Total: ${total.toFixed(2)}`;
        cartTotal.style.display = 'block';
}

function toggleCart() {
  const modal = document.getElementById('cartModal')
  if(modal.style.display === 'block') {
     modal.classList.remove('active');
     setTimeout(() => {
        modal.style.display = 'none'
        hideCheckout();
     }, 400);
  } else {
        modal.style.display = 'block'
        setTimeout(() => {
           modal.classList.add('active')
        }, 10);
  }
}

function showCheckout() {
   if(cart.length === 0) return;

   document.getElementById('cartItems').style.display ='none';
   document.getElementById('cartTotal').style.display ='none';
   document.getElementById('checkoutForm').classList.add('active');
}

function hideCheckout() {
   
   document.getElementById('cartItems').style.display ='block';
   document.getElementById('cartTotal').style.display ='block';
   document.getElementById('checkoutForm').classList.remove('active');
}

function selectPayment(method, evt) {
    const ev = evt;
    currentPaymentMethod = (method || '').toString().toLowerCase();
    document.querySelectorAll('.payment-method').forEach(btn => btn.classList.remove('active'));
    if (ev && ev.target) ev.target.classList.add('active');

    const creditCardForm = document.getElementById('creditCardForm');
    if (creditCardForm) {
        if (currentPaymentMethod === 'credit' || currentPaymentMethod === 'credit card') {
            creditCardForm.style.display = 'block';
        } else {
            creditCardForm.style.display = 'none';
        }
    }
}

function processOrder(event) {
    event.preventDefault();
    if (cart.length === 0) return;

    const form = event.target;
    const formData = new FormData(form);

    const orderData = {
        item: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        customer: {
            name: formData.get('fullName') || formData.get('fullname') || '',
            email: formData.get('email') || '',
            phone: formData.get('phone') || ''
        },

        shipping: {
            address: formData.get('address') || '',
            city: formData.get('city') || '',
            zipCode: formData.get('zipCode') || '',
            country: formData.get('country') || ''
        },

        payment: {
            method: currentPaymentMethod
        }
    };

    // Log orderData so it's used and to aid debugging
    console.log('Order data:', orderData);

    const placeOrderBtn = document.querySelector('.place-order-btn');
    if (placeOrderBtn) {
        placeOrderBtn.innerHTML = '<i class="fa-solid fa-spinner"></i> Processing...';
        placeOrderBtn.disabled = true;
    }
    setTimeout(() => {
        alert('Order placed successfully!');

        cart = [];
        updateCartCount();
        renderCart();
        toggleCart();
        form.reset();

        if (placeOrderBtn) {
            placeOrderBtn.innerHTML = '<i class="fa-solid fa-rocket"></i> Place Order';
            placeOrderBtn.disabled = false;
        }
    }, 2000);
}

document.addEventListener('DOMContentLoaded', function() {
    const cardNumberInput = document.getElementById('cardNumber');
    const expiryInput = document.getElementById('expiryDate');
    const cvvInput = document.getElementById('cvv');


    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }

    if (expiryInput) {
        expiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0,2) + '/' + value.substring(2,4);
            }

            e.target.value = value;
        });
    }

    if (cvvInput) {
        cvvInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/[^0-9]/g, '').substring(0,4);
        });
    }
});

document.getElementById('cartModal').addEventListener('click', function(e) {
    if (e.target === this) {
        toggleCart();
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
       e.preventDefault();
       const target = document.querySelector(this.getAttribute('href'));
       if (target) {
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
       }
    });

});

document.addEventListener('DOMContentLoaded', function() {
   renderProducts();
   updateCartCount();
   window.hideCheckout = hideCheckout;
   window.processOrder = processOrder;
   window.hidecheckout = hideCheckout;
   window.proccessOrder = processOrder;
});
