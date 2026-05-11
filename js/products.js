const productsData = [
    { id: 1, name: "كرسي استرخاء مودرن", category: "living", price: 1200, image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 2, name: "سرير كينج سايز", category: "bedroom", price: 3500, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 3, name: "أريكة ثلاثية", category: "living", price: 2800, image: "https://images.unsplash.com/photo-1519961655809-36fa35698c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 4, name: "مكتب عمل زجاجي", category: "office", price: 950, image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 5, name: "طاولة طعام خشبية", category: "kitchen", price: 1500, image: "https://images.unsplash.com/photo-1556910103-1c02745a872f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 6, name: "كرسي مكتب مريح", category: "office", price: 450, image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 7, name: "دولاب ملابس كبير", category: "bedroom", price: 4200, image: "https://images.unsplash.com/photo-1595526114101-23b5bf06a206?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 8, name: "طقم كنب زاوية", category: "living", price: 5500, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" }
];

document.addEventListener('DOMContentLoaded', () => {
    const productsGrid = document.getElementById('productsGrid');
    const searchInput = document.getElementById('searchInput');
    const categoryRadios = document.querySelectorAll('input[name="category"]');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');

    const renderProducts = (products) => {
        productsGrid.innerHTML = '';
        if (products.length === 0) {
            productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align:center;">لا توجد منتجات مطابقة للبحث.</p>';
            return;
        }

        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card scroll-animate visible'; // Make visible immediately for filtered items
            
            card.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="product-overlay">
                        <button class="btn btn-primary" onclick="alert('تمت الإضافة للسلة')">أضف إلى السلة</button>
                        <button class="btn btn-outline">عرض التفاصيل</button>
                    </div>
                </div>
                <div class="product-info">
                    <div class="product-category">${getCategoryName(product.category)}</div>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">${product.price.toLocaleString()} ريال</div>
                </div>
            `;
            productsGrid.appendChild(card);
        });
    };

    const getCategoryName = (cat) => {
        const categories = {
            'living': 'صالونات',
            'bedroom': 'غرف نوم',
            'kitchen': 'مطابخ',
            'office': 'مكاتب'
        };
        return categories[cat] || cat;
    };

    const filterProducts = () => {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedCategory = document.querySelector('input[name="category"]:checked').value;
        const maxPrice = parseInt(priceRange.value);

        const filtered = productsData.filter(product => {
            const matchSearch = product.name.toLowerCase().includes(searchTerm);
            const matchCategory = selectedCategory === 'all' || product.category === selectedCategory;
            const matchPrice = product.price <= maxPrice;

            return matchSearch && matchCategory && matchPrice;
        });

        renderProducts(filtered);
    };

    // Check URL params for initial category filter
    const urlParams = new URLSearchParams(window.location.search);
    const initialCategory = urlParams.get('category');
    if (initialCategory) {
        const radio = document.querySelector(`input[name="category"][value="${initialCategory}"]`);
        if (radio) radio.checked = true;
    }

    // Event Listeners
    searchInput.addEventListener('input', filterProducts);
    categoryRadios.forEach(radio => radio.addEventListener('change', filterProducts));
    priceRange.addEventListener('input', (e) => {
        priceValue.textContent = parseInt(e.target.value).toLocaleString() + ' ريال';
        filterProducts();
    });

    // Initial render
    filterProducts();
});
