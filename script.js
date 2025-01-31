class StickyNavigation {
    constructor() {
      this.currentId = null;
      this.currentTab = null;
      this.tabContainerHeight = 70; // Same as the height in CSS
      this.initEvents();
    }
  
    initEvents() {
      const self = this;
      // Attach click handlers to tabs
      document.querySelectorAll('.et-hero-tab').forEach(tab => {
        tab.addEventListener('click', function (event) {
          self.onTabClick(event, this);
        });
      });
  
      // Listen for scroll events
      window.addEventListener('scroll', () => this.onScroll());
    }
  
    onTabClick(event, element) {
      event.preventDefault(); // Prevent default behavior
      const targetId = element.getAttribute('href'); // Get the target section ID
      const targetSection = document.querySelector(targetId);
  
      if (targetSection) {
        const scrollTop = targetSection.offsetTop - this.tabContainerHeight + 1;
        window.scrollTo({
          top: scrollTop,
          behavior: 'smooth' // Enable smooth scrolling
        });
      }
    }
  
    onScroll() {
      this.highlightCurrentTab();
    }
  
    highlightCurrentTab() {
      let newCurrentId = null;
      let newCurrentTab = null;
  
      document.querySelectorAll('.et-hero-tab').forEach(tab => {
        const id = tab.getAttribute('href');
        const target = document.querySelector(id);
  
        if (target) {
          const offsetTop = target.offsetTop - this.tabContainerHeight;
          const offsetBottom = offsetTop + target.offsetHeight;
  
          if (window.scrollY >= offsetTop && window.scrollY < offsetBottom) {
            newCurrentId = id;
            newCurrentTab = tab;
          }
        }
      });
  
      if (this.currentId !== newCurrentId) {
        this.currentId = newCurrentId;
        this.currentTab = newCurrentTab;
  
        // Update the slider position
        this.updateSlider();
      }
    }
  
    updateSlider() {
      const slider = document.querySelector('.et-hero-tab-slider');
      if (this.currentTab && slider) {
        slider.style.width = this.currentTab.offsetWidth + 'px';
        slider.style.left = this.currentTab.offsetLeft + 'px';
      }
    }
  }
  
  // Initialize the sticky navigation
  document.addEventListener('DOMContentLoaded', () => {
    new StickyNavigation();
  });


document.getElementById('search-icon').addEventListener('click', function() {
  const searchBar = document.getElementById('search-bar');
  searchBar.style.display = 'block'; 
  setTimeout(function() {
    searchBar.classList.add('open'); 
  }, 10);
});
 

// add-to-cart

let cart = [];

function addToCart(productName, price) {
   
    cart.push({ name: productName, price: price });


    updateCartCount();
}

function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    cartCountElement.textContent = cart.length;
}