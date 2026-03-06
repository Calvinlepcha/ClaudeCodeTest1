(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.dataset.page;

    // Background animations
    (function initBgAnimation() {
      // Gradient blobs
      var blobHTML = '<div class="bg-blob bg-blob-1"></div><div class="bg-blob bg-blob-2"></div><div class="bg-blob bg-blob-3"></div>';
      document.body.insertAdjacentHTML('afterbegin', blobHTML);

      // Floating shapes container
      var shapesContainer = document.createElement('div');
      shapesContainer.className = 'bg-shapes';
      document.body.insertBefore(shapesContainer, document.body.firstChild);

      var shapeColors = ['#C8702A', '#5A7247', '#D4AC0D', '#E8A838', '#E67E22'];
      var shapeTypes = ['50%', '30% 70% 70% 30% / 30% 30% 70% 70%', '60% 40% 30% 70% / 60% 30% 70% 40%'];

      function spawnShape() {
        var shape = document.createElement('div');
        shape.className = 'bg-shape';
        var size = 8 + Math.random() * 18;
        var color = shapeColors[Math.floor(Math.random() * shapeColors.length)];
        var borderRadius = shapeTypes[Math.floor(Math.random() * shapeTypes.length)];
        var duration = 12 + Math.random() * 18;
        var left = Math.random() * 100;

        shape.style.width = size + 'px';
        shape.style.height = size + 'px';
        shape.style.left = left + '%';
        shape.style.background = color;
        shape.style.opacity = '0';
        shape.style.borderRadius = borderRadius;
        shape.style.animationDuration = duration + 's';
        shape.style.animationDelay = '0s';

        shapesContainer.appendChild(shape);
        setTimeout(function () {
          shape.remove();
        }, duration * 1000);
      }

      // Spawn initial batch spread out
      for (var i = 0; i < 8; i++) {
        setTimeout(spawnShape, i * 1500);
      }
      // Keep spawning
      setInterval(spawnShape, 3000);
    })();

    // Mobile nav toggle
    var hamburger = document.querySelector('.hamburger');
    var mobileMenu = document.querySelector('.mobile-menu');
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', function () {
        mobileMenu.classList.toggle('open');
      });
    }

    // Scroll fade-in
    var faders = document.querySelectorAll('.fade-in');
    if (faders.length && 'IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      faders.forEach(function (el) { obs.observe(el); });
    }

    // Toast helper
    function showToast(message) {
      var existing = document.querySelector('.toast');
      if (existing) existing.remove();
      var toast = document.createElement('div');
      toast.className = 'toast';
      toast.textContent = message;
      document.body.appendChild(toast);
      requestAnimationFrame(function () {
        toast.classList.add('show');
      });
      setTimeout(function () {
        toast.classList.remove('show');
        setTimeout(function () { toast.remove(); }, 300);
      }, 2500);
    }

    // Render product cards
    function renderProductCards(container, products) {
      if (!container) return;
      container.innerHTML = '';
      products.forEach(function (p) {
        var card = document.createElement('div');
        card.className = 'product-card fade-in visible';
        card.innerHTML =
          '<div class="product-card-img" style="background:' + p.color + '">' + p.name + '</div>' +
          '<div class="product-card-body">' +
            '<h3>' + p.name + '</h3>' +
            '<div class="product-card-weight">' + p.weight + '</div>' +
            '<div class="product-card-desc">' + p.description + '</div>' +
            '<div class="product-card-footer">' +
              '<span class="product-card-price">\u20B9' + p.price + '</span>' +
              '<button class="btn btn-primary btn-sm add-to-cart-btn" data-id="' + p.id + '">Add to Cart</button>' +
            '</div>' +
          '</div>';
        container.appendChild(card);
      });

      container.querySelectorAll('.add-to-cart-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          Cart.addItem(this.dataset.id, 1);
          showToast('Added to cart!');
        });
      });
    }

    // Home page: featured products
    if (page === 'home') {
      var featuredGrid = document.querySelector('.featured-grid');
      if (featuredGrid) {
        var featured = PRODUCTS.filter(function (p) {
          return p.tags.indexOf('bestseller') !== -1;
        }).slice(0, 3);
        renderProductCards(featuredGrid, featured);
      }
    }

    // Products page
    if (page === 'products') {
      var productsGrid = document.querySelector('.all-products-grid');
      var filterBtns = document.querySelectorAll('.filter-btn');

      function filterProducts(tag) {
        var filtered = tag === 'all' ? PRODUCTS : PRODUCTS.filter(function (p) {
          return p.tags.indexOf(tag) !== -1;
        });
        renderProductCards(productsGrid, filtered);
      }

      filterProducts('all');

      filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          filterBtns.forEach(function (b) { b.classList.remove('active'); });
          this.classList.add('active');
          filterProducts(this.dataset.filter);
        });
      });
    }

    // Cart page
    if (page === 'cart') {
      renderCart();
    }

    function renderCart() {
      var cartItemsEl = document.querySelector('.cart-items');
      var cartSummaryEl = document.querySelector('.cart-summary');
      var cartEmptyEl = document.querySelector('.cart-empty');
      var cartContentEl = document.querySelector('.cart-content');
      if (!cartItemsEl) return;

      var items = Cart.getItems();

      if (items.length === 0) {
        if (cartContentEl) cartContentEl.style.display = 'none';
        if (cartEmptyEl) cartEmptyEl.style.display = 'block';
        return;
      }

      if (cartContentEl) cartContentEl.style.display = 'block';
      if (cartEmptyEl) cartEmptyEl.style.display = 'none';

      cartItemsEl.innerHTML = '';
      items.forEach(function (item) {
        var product = getProductById(item.productId);
        if (!product) return;
        var lineTotal = product.price * item.qty;
        var row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML =
          '<div class="cart-item-img" style="background:' + product.color + '">' + product.name + '</div>' +
          '<div class="cart-item-info">' +
            '<h4>' + product.name + '</h4>' +
            '<span class="cart-item-price">\u20B9' + product.price + ' &times; ' + item.qty + '</span>' +
          '</div>' +
          '<div class="cart-item-actions">' +
            '<button class="qty-btn qty-minus" data-id="' + product.id + '">&minus;</button>' +
            '<span class="cart-item-qty">' + item.qty + '</span>' +
            '<button class="qty-btn qty-plus" data-id="' + product.id + '">+</button>' +
          '</div>' +
          '<div class="cart-item-total">\u20B9' + lineTotal + '</div>' +
          '<button class="cart-item-remove" data-id="' + product.id + '">&times;</button>';
        cartItemsEl.appendChild(row);
      });

      // Qty buttons
      cartItemsEl.querySelectorAll('.qty-minus').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = this.dataset.id;
          var items = Cart.getItems();
          for (var i = 0; i < items.length; i++) {
            if (items[i].productId === id) {
              Cart.updateQty(id, items[i].qty - 1);
              break;
            }
          }
          renderCart();
        });
      });
      cartItemsEl.querySelectorAll('.qty-plus').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = this.dataset.id;
          var items = Cart.getItems();
          for (var i = 0; i < items.length; i++) {
            if (items[i].productId === id) {
              Cart.updateQty(id, items[i].qty + 1);
              break;
            }
          }
          renderCart();
        });
      });
      cartItemsEl.querySelectorAll('.cart-item-remove').forEach(function (btn) {
        btn.addEventListener('click', function () {
          Cart.removeItem(this.dataset.id);
          renderCart();
        });
      });

      // Summary
      if (cartSummaryEl) {
        var subtotal = Cart.getSubtotal();
        var shipping = subtotal >= 500 ? 0 : 50;
        var total = subtotal + shipping;
        cartSummaryEl.querySelector('.summary-subtotal').textContent = '\u20B9' + subtotal;
        cartSummaryEl.querySelector('.summary-shipping').textContent = shipping === 0 ? 'FREE' : '\u20B9' + shipping;
        cartSummaryEl.querySelector('.summary-total').textContent = '\u20B9' + total;
      }
    }

    // Checkout page
    if (page === 'checkout') {
      var orderSummaryEl = document.querySelector('.order-summary-items');
      if (orderSummaryEl) {
        var items = Cart.getItems();
        orderSummaryEl.innerHTML = '';
        items.forEach(function (item) {
          var product = getProductById(item.productId);
          if (!product) return;
          var div = document.createElement('div');
          div.className = 'order-summary-item';
          div.innerHTML = '<span>' + product.name + ' &times; ' + item.qty + '</span><span>\u20B9' + (product.price * item.qty) + '</span>';
          orderSummaryEl.appendChild(div);
        });

        var subtotal = Cart.getSubtotal();
        var shipping = subtotal >= 500 ? 0 : 50;
        var total = subtotal + shipping;
        var summaryTotals = document.querySelector('.order-summary-totals');
        if (summaryTotals) {
          summaryTotals.innerHTML =
            '<div class="order-summary-item"><span>Subtotal</span><span>\u20B9' + subtotal + '</span></div>' +
            '<div class="order-summary-item"><span>Shipping</span><span>' + (shipping === 0 ? 'FREE' : '\u20B9' + shipping) + '</span></div>' +
            '<div class="order-summary-item" style="font-weight:700;border-top:2px solid var(--color-border);padding-top:0.75rem;margin-top:0.5rem"><span>Total</span><span>\u20B9' + total + '</span></div>';
        }
      }

      // Checkout form
      var form = document.getElementById('checkout-form');
      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var valid = true;
          var fields = form.querySelectorAll('[required]');
          fields.forEach(function (f) {
            f.classList.remove('error');
            if (!f.value.trim()) {
              f.classList.add('error');
              valid = false;
            }
          });
          if (!valid) { showToast('Please fill in all required fields.'); return; }

          Cart.clear();
          document.querySelector('.modal-overlay').classList.add('open');
        });
      }

      var modalBtn = document.querySelector('.modal-close-btn');
      if (modalBtn) {
        modalBtn.addEventListener('click', function () {
          document.querySelector('.modal-overlay').classList.remove('open');
          window.location.href = 'index.html';
        });
      }
    }
  });
})();
