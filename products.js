
// Enhanced product details loading with dynamic text sizing and product grid
function loadProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productName = urlParams.get('name');
    const productImage = urlParams.get('image');
    const productType = urlParams.get('type');

    // Show image loader
    const imageLoader = document.getElementById('imageLoader');
    const imgElement = document.getElementById('productImage');
    
    if (imageLoader) {
        imageLoader.style.opacity = '1';
    }

    // Update product heading and products section title 
    if (productType) {
        const formattedType = productType.charAt(0).toUpperCase() + productType.slice(1) + ' Products';
        document.getElementById('productName').textContent = formattedType;
        document.getElementById('productsTitle').textContent = formattedType;
        document.title = formattedType + ' - Product Details';
    } else if (productName) {
        document.getElementById('productName').textContent = productName;
        document.title = productName + ' - Product Details';
    }

    // Handle image loading
    if (productImage && productName) {
        const imagePath = `/importexp/${productImage}`;
        
        imgElement.onload = function() {
            if (imageLoader) {
                setTimeout(() => {
                    imageLoader.style.opacity = '0';
                }, 100);
            }
        };
        
        imgElement.onerror = function() {
            const displayName = productName ? productName.replace('Dehydrated ', '') : 'Product';
            this.src = `https://via.placeholder.com/720x600/f3f4f6/9ca3af?text=${encodeURIComponent(displayName)}`;
            if (imageLoader) {
                setTimeout(() => {
                    imageLoader.style.opacity = '0';
                }, 100);
            }
        };
        
        imgElement.src = imagePath;
        imgElement.alt = productName || 'Product Image';
    } else {
        const displayName = productName ? productName.replace('Dehydrated ', '') : 'Product';
        imgElement.src = `https://via.placeholder.com/720x600/f3f4f6/9ca3af?text=${encodeURIComponent(displayName)}`;
        imgElement.alt = productName || 'Product Image';
        if (imageLoader) {
            setTimeout(() => {
                imageLoader.style.opacity = '0';
            }, 100);
        }
    }

    // Load and format description with dynamic sizing
    const descriptionElement = document.getElementById('productDescription');
    
    if (productType && window.productData && window.productData[productType]) {
        const categoryData = window.productData[productType];
        const description = categoryData.description;
        
        // Split description into paragraphs and format
        const paragraphs = description.split('\n\n');
        const formattedDescription = paragraphs.map(paragraph => 
            `<p>${paragraph}</p>`
        ).join('');
        
        descriptionElement.innerHTML = formattedDescription;
        
        // Apply dynamic text sizing based on content length
        applyDynamicTextSizing(description);
        
        // Load products for this category
        loadCategoryProducts(productType, categoryData);
        
    } else {
        descriptionElement.innerHTML = '<p>Product description not available. This is a premium quality product from MAGS Export & Import, ensuring the highest standards of quality and freshness.</p>';
        descriptionElement.className = descriptionElement.className.replace(/\b(short|medium|long|extra-long)-content\b/g, '') + ' short-content';
        
        // Show empty state for products
        showEmptyProductsState();
    }
}

// Function to load products for the selected category
function loadCategoryProducts(productType, categoryData) {
    const productsGrid = document.getElementById('productsGrid');
    
    if (!categoryData.products || categoryData.products.length === 0) {
        showEmptyProductsState();
        return;
    }
    
    // Clear existing content
    productsGrid.innerHTML = '';
    
    // Create product cards
    categoryData.products.forEach((product, index) => {
        const productCard = createProductCard(product, productType, index);
        productsGrid.appendChild(productCard);
    });
}

// Function to create individual product card
function createProductCard(product, productType, index) {
    const card = document.createElement('a');
    card.href = `#`; // You can modify this to link to individual product pages
    card.className = 'min-w-[120px] w-[38vw] sm:w-full snap-start flex-shrink-0 sm:flex-shrink group p-2 rounded-lg shadow-gray-300 shadow-md hover:shadow-lg bg-white hover:bg-gray-50 transform transition-all duration-300 hover:-translate-y-1';
    
    // Add click handler for individual product details if needed
    card.addEventListener('click', (e) => {
        e.preventDefault();
        // You can add functionality to show individual product details here
        console.log('Product clicked:', product);
    });
    
    card.innerHTML = `
        <div class="relative w-full aspect-[4/3] rounded-md overflow-hidden bg-gray-100">
            <img 
                alt="${product.name}"
                class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src="/importexp/${product.image}"
                loading="lazy"
                onerror="this.src='https://via.placeholder.com/300x225/f3f4f6/9ca3af?text=${encodeURIComponent(product.name.replace('Dehydrated ', '').replace('Genuine ', '').replace('Full Grain ', '').replace('Top Grain ', '').replace('Split Grain ', '').replace('Bonded ', '').replace('Denver ', ''))}'"
            >
        </div>
        <div class="mt-2">
            <h2 class="text-gray-900 title-font text-sm font-medium leading-tight group-hover:text-blue-600 transition-colors">
                ${product.name}
            </h2>
        </div>
    `;
    
    return card;
}

// Function to show empty state when no products are available
function showEmptyProductsState() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = `
        <div class="col-span-full flex flex-col items-center justify-center py-12 text-center">
            <svg class="w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
            </svg>
            <h3 class="text-lg font-medium text-gray-900 mb-2">No Products Available</h3>
            <p class="text-gray-500">Products for this category will be added soon.</p>
        </div>
    `;
}

// Function to apply dynamic text sizing based on content length
function applyDynamicTextSizing(content) {
    const descriptionElement = document.getElementById('productDescription');
    const contentLength = content.length;
    
    // Remove existing content length classes
    descriptionElement.className = descriptionElement.className.replace(/\b(short|medium|long|extra-long)-content\b/g, '');
    
    // Apply appropriate class based on content length with more granular control
    if (contentLength < 200) {
        descriptionElement.classList.add('short-content');
    } else if (contentLength < 500) {
        descriptionElement.classList.add('medium-content');
    } else if (contentLength < 1000) {
        descriptionElement.classList.add('long-content');
    } else {
        descriptionElement.classList.add('extra-long-content');
    }
}

// Load product details when page loads
document.addEventListener('DOMContentLoaded', loadProductDetails);
// animation

// Lightweight scroll animation script
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve after animation to improve performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    animatedElements.forEach(el => observer.observe(el));
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', initScrollAnimations);

// Preserve any existing functionality (add your original JavaScript here)
// Example placeholder functions:
function loadProductData() {
    // Your original product loading logic
}

function updateProductGrid() {
    // Your original grid update logic
}