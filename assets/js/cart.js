function renderCart() {
      const container = document.getElementById('cartItemsContainer');
      const cart = JSON.parse(localStorage.getItem('cyberCart')) || [];
      
      if (cart.length === 0) {
        container.innerHTML = '<p class="empty-msg">Your cart is currently empty. <br><a href="collection.html" style="color:#00f0ff; font-weight:bold;">Explore Gear Collections</a></p>';
        document.getElementById('grandTotal').innerText = '$0';
        return;
      }

      let html = '';
      let total = 0;

      cart.forEach((item, index) => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;
        html += `
          <div class="cart-item">
            <div class="cart-item-info">
              <h4>${item.title}</h4>
              <p>$${item.price} x ${item.qty} = $${itemTotal}</p>
            </div>
            <div class="qty-controls">
              <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
              <span style="font-weight: bold; color: white;">${item.qty}</span>
              <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
            </div>
          </div>
        `;
      });

      container.innerHTML = html;
      document.getElementById('grandTotal').innerText = '$' + total;
    }

    function changeQty(index, delta) {
      let cart = JSON.parse(localStorage.getItem('cyberCart')) || [];
      cart[index].qty += delta;
      if (cart[index].qty <= 0) {
        cart.splice(index, 1);
      }
      localStorage.setItem('cyberCart', JSON.stringify(cart));
      renderCart();
    }

    function handleCheckout(e) {
      e.preventDefault();
      const cart = JSON.parse(localStorage.getItem('cyberCart')) || [];
      if (cart.length === 0) {
        alert('Your cart is empty! Add items before checking out.');
        return;
      }
      
      // Clear cart
      localStorage.removeItem('cyberCart');
      renderCart();
      
      document.getElementById('checkoutForm').style.display = 'none';
      document.getElementById('successMsg').style.display = 'block';
    }

    // Initial render
    renderCart();