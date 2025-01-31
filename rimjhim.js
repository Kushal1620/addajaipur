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

 
  // filter
  // Filters and Sorting
  const filters = {
    availability: 'all',
    color: 'all',
    sortBy: 'featured',
  };

  const productList = document.getElementById('product-list');
  const products = Array.from(document.querySelectorAll('.product-card'));

  function applyFiltersAndSorting() {
    let filteredProducts = products;

    // Filter by availability
    if (filters.availability !== 'all') {
      filteredProducts = filteredProducts.filter(product =>
        product.getAttribute('data-availability') === filters.availability
      );
    }

    // Filter by color
    if (filters.color !== 'all') {
      filteredProducts = filteredProducts.filter(product =>
        product.getAttribute('data-color') === filters.color
      );
    }

    // Sort products
    if (filters.sortBy === 'low-high') {
      filteredProducts.sort((a, b) => a.getAttribute('data-price') - b.getAttribute('data-price'));
    } else if (filters.sortBy === 'high-low') {
      filteredProducts.sort((a, b) => b.getAttribute('data-price') - a.getAttribute('data-price'));
    }

    // Render products
    productList.innerHTML = '';
    filteredProducts.forEach(product => productList.appendChild(product));
  }

  document.getElementById('availability').addEventListener('change', (e) => {
    filters.availability = e.target.value;
    applyFiltersAndSorting();
  });

  document.getElementById('color').addEventListener('change', (e) => {
    filters.color = e.target.value;
    applyFiltersAndSorting();
  });

  document.getElementById('sort-by').addEventListener('change', (e) => {
    filters.sortBy = e.target.value;
    applyFiltersAndSorting();
  });

  // Initial render
  applyFiltersAndSorting();
  
