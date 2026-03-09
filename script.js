// ============================================
// 1. توليد 300 منتج تلقائياً
// ============================================

const categories = ['electronics', 'clothing', 'home', 'books', 'sports'];
const categoryNames = {
    'electronics': 'إلكترونيات',
    'clothing': 'ملابس',
    'home': 'منزل',
    'books': 'كتب',
    'sports': 'رياضة'
};

const productNames = {
    'electronics': ['هاتف ذكي', 'لابتوب', 'سماعة بلوتوث', 'ساعة ذكية', 'كاميرا', 'تابلت', 'شاشة ذكية', 'طابعة', 'راوتر', 'سماعات رأس'],
    'clothing': ['تيشيرت', 'بنطال', 'فستان', 'جاكيت', 'حذاء رياضي', 'قبعة', 'حقيبة', 'نظارة شمسية', 'حزام', 'جوارب'],
    'home': ['مصباح', 'وسادة', 'سجادة', 'طاولة', 'كرسي', 'خزانة', 'مرآة', 'ستائر', 'مكيف', 'مروحة'],
    'books': ['كتاب رومانسي', 'كتاب علمي', 'كتاب تاريخ', 'كتاب تطوير ذات', 'كتاب أطفال', 'مجلة', 'كتاب ديني', 'كتاب فن', 'كتاب طب', 'كتاب رياضة'],
    'sports': ['كرة قدم', 'مضرب تنس', 'عصا جولف', 'حذاء رياضي', 'حقيبة رياضية', 'حزام تدريب', 'مكابس', 'حبل قفز', 'أوزان', 'سجادة يوجا']
};

// دالة لتوليد منتج عشوائي
function generateProduct(id) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const name = productNames[category][Math.floor(Math.random() * productNames[category].length)];
    const price = Math.floor(Math.random() * 1000) + 50;
    const rating = (Math.random() * 2 + 3).toFixed(1);
    const reviews = Math.floor(Math.random() * 500) + 10;
    
    return {
        id: id,
        name: `${name} ${id}`,
        category: category,
        categoryName: categoryNames[category],
        price: price,
        rating: rating,
        reviews: reviews,
        image: `https://via.placeholder.com/300x250/232f3e/febd69?text=Product+${id}`,
        inStock: Math.random() > 0.1
    };
}

// توليد 300 منتج
let products = [];
for (let i = 1; i <= 300; i++) {
    products.push(generateProduct(i));
}

// ============================================
// 2. المتغيرات العامة
// ============================================

let cart = [];
let filteredProducts = [...products];

// ============================================
// 3. عناصر DOM
// ============================================

const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const sortFilter = document.getElementById('sortFilter');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartSidebar = document.getElementById('cartSidebar');
const cartIcon = document.getElementById('cartIcon');
const closeCart = document.getElementById('closeCart');
const productCount = document.getElementById('productCount');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
const modalBtn = document.getElementById('modalBtn');
const gridView = document.getElementById('gridView');
const listView = document.getElementById('listView');

// ============================================
// 4. عرض المنتجات
// ============================================

function displayProducts(productsToDisplay) {
    productsGrid.innerHTML = '';
    productCount.textContent = productsToDisplay.length;
    
    if (productsToDisplay.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 50px; font-size: 18px;">لا توجد منتجات تطابق بحثك</p>';
        return;
    }
    
    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="category">${product.categoryName}</p>
                <div class="rating">
                    <span class="stars">
                        ${'★'.repeat(Math.floor(product.rating))}
                        ${product.rating % 1 >= 0.5 ? '½' : ''}
                    </span>
                    <span class="rating-text">(${product.reviews} تقييم)</span>
                </div>
                <p class="price">${product.price} ر.س</p>
                <p class="stock ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                    ${product.inStock ? 'متوفر' : 'غير متوفر'}
                </p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> أضف للسلة
                </button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// ============================================
// 5. البحث
// ============================================

function searchProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.categoryName.toLowerCase().includes(searchTerm)
    );
    applyFilters();
}

searchInput.addEventListener('input', searchProducts);
searchBtn.addEventListener('click', searchProducts);

// ============================================
// 6. الفلاتر
// ============================================

function applyFilters() {
    // فلتر التصنيف
    const category = categoryFilter.value;
    if (category !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    
    // فلتر السعر
    const price = priceFilter.value;
    if (price === 'low') {
        filteredProducts = filteredProducts.filter(p => p.price < 100);
    } else if (price === 'medium') {
        filteredProducts = filteredProducts.filter(p => p.price >= 100 && p.price <= 500);
    } else if (price === 'high') {
        filteredProducts = filteredProducts.filter(p => p.price > 500);
    }
    
    // الترتيب
    const sort = sortFilter.value;
    if (sort === 'price-asc') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sort === 'name') {
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    displayProducts(filteredProducts);
}

categoryFilter.addEventListener('change', applyFilters);
priceFilter.addEventListener('change', applyFilters);
sortFilter.addEventListener('change', applyFilters);

// ============================================
// 7. سلة المشتريات
// ============================================

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
    showModal('تمت الإضافة', `تمت إضافة "${product.name}" إلى السلة بنجاح`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    // تحديث عدد العناصر
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // تحديث قائمة السلة
    cartItems.innerHTML = '';
    let total = 0;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 30px; color: #666;">السلة فارغة</p>';
    } else {
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="cart-item-price">${item.price} ر.س × ${item.quantity}</p>
                    <div class="cart-item-quantity">
                        <button onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            cartItems.appendChild(cartItem);
        });
    }
    
    // تحديث المجموع
    cartTotal.textContent = total + ' ر.س';
}

// ============================================
// 8. التحكم في السلة الجانبية
// ============================================

cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
});

// إغلاق السلة عند النقر خارجها
cartSidebar.addEventListener('click', (e) => {
    if (e.target === cartSidebar) {
        cartSidebar.classList.remove('active');
    }
});

// ============================================
// 9. نافذة التنبيهات المنبثقة
// ============================================

function showModal(title, message) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalMessage').textContent = message;
    modal.classList.add('active');
}

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
});

modalBtn.addEventListener('click', () => {
    modal.classList.remove('active');
});

// إغلاق النافذة عند النقر خارجها
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// ============================================
// 10. تبديل عرض المنتجات
// ============================================

gridView.addEventListener('click', () => {
    gridView.classList.add('active');
    listView.classList.remove('active');
    productsGrid.classList.remove('list-view');
});

listView.addEventListener('click', () => {
    listView.classList.add('active');
    gridView.classList.remove('active');
    productsGrid.classList.add('list-view');
});

// ============================================
// 11. إتمام الشراء
// ============================================

document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        showModal('تنبيه', 'السلة فارغة! أضف منتجات أولاً');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showModal('إتمام الشراء', `تمت إضافة ${cart.length} منتج للمشتريات. المجموع: ${total} ر.س`);
    cart = [];
    updateCart();
});

// ============================================
// 12. التهيئة الأولية
// ============================================

// عرض جميع المنتجات عند تحميل الصفحة
displayProducts(products);

// ============================================
// 13. تحسينات إضافية
// ============================================

// إضافة تأثيرات عند التمرير
window.addEventListener('scroll', () => {
    const header = document.querySelector('.main-header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    }
});

// إضافة تأثيرات عند تمرير الماوس على المنتجات
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// ============================================
// 14. حفظ السلة في LocalStorage
// ============================================

// حفظ السلة عند الإغلاق
window.addEventListener('beforeunload', () => {
    localStorage.setItem('amazonCart', JSON.stringify(cart));
});

// استرجاع السلة عند التحميل
window.addEventListener('load', () => {
    const savedCart = localStorage.getItem('amazonCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
});

// ============================================
// 15. وظائف إضافية
// ============================================

// تصدير المنتجات كـ JSON
function exportProducts() {
    const dataStr = JSON.stringify(products, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'products.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

// إضافة زر تصدير في التذييل (اختياري)
const footer = document.querySelector('.main-footer');
const exportBtn = document.createElement('button');
exportBtn.textContent = 'تصدير المنتجات';
exportBtn.style.cssText = 'margin-top: 20px; padding: 10px 20px; background: var(--secondary-color); border: none; border-radius: 5px; cursor: pointer;';
exportBtn.onclick = exportProducts;
footer.appendChild(exportBtn);

console.log('تم تحميل الموقع بنجاح! 300 منتج جاهز.');