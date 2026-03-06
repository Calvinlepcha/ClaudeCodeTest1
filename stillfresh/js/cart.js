var Cart = (function () {
  var STORAGE_KEY = 'stillfresh_cart';

  function getItems() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveItems(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  function addItem(productId, qty) {
    var items = getItems();
    var found = false;
    for (var i = 0; i < items.length; i++) {
      if (items[i].productId === productId) {
        items[i].qty += (qty || 1);
        found = true;
        break;
      }
    }
    if (!found) {
      items.push({ productId: productId, qty: qty || 1 });
    }
    saveItems(items);
    updateBadge();
  }

  function removeItem(productId) {
    var items = getItems().filter(function (item) {
      return item.productId !== productId;
    });
    saveItems(items);
    updateBadge();
  }

  function updateQty(productId, qty) {
    if (qty <= 0) { removeItem(productId); return; }
    var items = getItems();
    for (var i = 0; i < items.length; i++) {
      if (items[i].productId === productId) {
        items[i].qty = qty;
        break;
      }
    }
    saveItems(items);
    updateBadge();
  }

  function getCount() {
    var items = getItems();
    var count = 0;
    for (var i = 0; i < items.length; i++) {
      count += items[i].qty;
    }
    return count;
  }

  function getSubtotal() {
    var items = getItems();
    var total = 0;
    for (var i = 0; i < items.length; i++) {
      var product = getProductById(items[i].productId);
      if (product) {
        total += product.price * items[i].qty;
      }
    }
    return total;
  }

  function clear() {
    localStorage.removeItem(STORAGE_KEY);
    updateBadge();
  }

  function updateBadge() {
    var badges = document.querySelectorAll('.cart-badge');
    var count = getCount();
    for (var i = 0; i < badges.length; i++) {
      badges[i].textContent = count > 0 ? count : '';
      badges[i].setAttribute('data-count', count);
      badges[i].classList.remove('bump');
      void badges[i].offsetWidth;
      if (count > 0) badges[i].classList.add('bump');
    }
  }

  return {
    getItems: getItems,
    addItem: addItem,
    removeItem: removeItem,
    updateQty: updateQty,
    getCount: getCount,
    getSubtotal: getSubtotal,
    clear: clear,
    updateBadge: updateBadge
  };
})();

document.addEventListener('DOMContentLoaded', function () {
  Cart.updateBadge();
});
