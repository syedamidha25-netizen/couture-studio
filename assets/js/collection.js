
    // Filter Functionality
    function filterItems(category) {
      const buttons = document.querySelectorAll('.filter-btn');
      buttons.forEach(btn => btn.classList.remove('active'));
      event.target.classList.add('active');

      const cards = document.querySelectorAll('.product-card');
      cards.forEach(card => {
        const cats = card.getAttribute('data-category');
        if (category === 'all' || cats.includes(category)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    }

    // Local Storage Cart Sync
    function updateCartCount() {
      const cart = JSON.parse(localStorage.getItem('cyberCart')) || [];
      const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
      document.getElementById('cartCount').innerText = totalCount;
    }

    function addToCart(title, price) {
      let cart = JSON.parse(localStorage.getItem('cyberCart')) || [];
      const existing = cart.find(item => item.title === title);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ title: title, price: price, qty: 1 });
      }
      localStorage.setItem('cyberCart', JSON.stringify(cart));
      updateCartCount();
      
      // Temporary button alert animation
      const btn = event.target;
      const originalText = btn.innerText;
      btn.innerText = '✓ Added!';
      btn.style.background = '#00f0ff';
      btn.style.color = '#0a0b10';
      setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = 'linear-gradient(90deg, #7b2cbf, #ff007f)';
        btn.style.color = '#ffffff';
      }, 1000);
    }

    // Initialize cart count on load
    updateCartCount();