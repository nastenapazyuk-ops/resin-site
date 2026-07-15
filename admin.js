// ===== АДМИН-ПАНЕЛЬ (ЧИСТАЯ) =====

// Загружаем товары из localStorage или создаем пустой массив
let products = JSON.parse(localStorage.getItem('products')) || [];

function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
}

function renderAdminProducts() {
    const container = document.getElementById('admin-products');
    if (!container) return;
    
    if (products.length === 0) {
        container.innerHTML = `
            <div style="text-align:center;padding:40px 20px;color:#6b4f3a;background:#fffcf8;border-radius:16px;">
                <p style="font-size:18px;">📦 Товаров пока нет</p>
                <p style="font-size:14px;opacity:0.7;">Добавьте первый товар через форму выше</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = products.map((product, index) => `
        <div class="admin-product-card">
            <img src="${product.mainImage || 'images/placeholder.jpg'}" alt="${product.name}" onerror="this.src='images/placeholder.jpg'">
            <div class="admin-product-info">
                <h3>${product.name}</h3>
                <p><strong>Цена:</strong> ${product.price} ₽</p>
                <p><strong>Категория:</strong> ${product.category || 'Не указана'}</p>
                <p><strong>Фото:</strong> ${product.mainImage ? '✅ Есть' : '❌ Нет'}</p>
                <p><strong>Видео:</strong> ${product.video ? '✅ Есть' : '❌ Нет'}</p>
                <p><strong>В наличии:</strong> ${product.inStock ? '✅ Да' : '❌ Нет'}</p>
                <div class="admin-actions">
                    <button onclick="editProduct(${index})" class="btn-edit">✏️ Редактировать</button>
                    <button onclick="deleteProduct(${index})" class="btn-delete">🗑️ Удалить</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Добавление товара
document.getElementById('add-product-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const newProduct = {
        id: Date.now(),
        name: document.getElementById('name').value,
        price: document.getElementById('price').value,
        category: document.getElementById('category').value,
        description: document.getElementById('description').value,
        specs: document.getElementById('specs').value,
        mainImage: document.getElementById('mainImage').value || '',
        extraImages: document.getElementById('extraImages').value || '',
        video: document.getElementById('video').value || '',
        inStock: document.getElementById('inStock').checked
    };
    
    products.push(newProduct);
    saveProducts();
    renderAdminProducts();
    this.reset();
    document.getElementById('mainImage-preview').src = 'images/placeholder.jpg';
    alert('✅ Товар добавлен!');
});

// Удаление
function deleteProduct(index) {
    if (confirm('Удалить товар?')) {
        products.splice(index, 1);
        saveProducts();
        renderAdminProducts();
    }
}

// Редактирование
function editProduct(index) {
    const product = products[index];
    document.getElementById('edit-index').value = index;
    document.getElementById('edit-name').value = product.name;
    document.getElementById('edit-price').value = product.price;
    document.getElementById('edit-category').value = product.category || '';
    document.getElementById('edit-description').value = product.description || '';
    document.getElementById('edit-specs').value = product.specs || '';
    document.getElementById('edit-mainImage').value = product.mainImage || '';
    document.getElementById('edit-extraImages').value = product.extraImages || '';
    document.getElementById('edit-video').value = product.video || '';
    document.getElementById('edit-inStock').checked = product.inStock;
    document.getElementById('edit-mainImage-preview').src = product.mainImage || 'images/placeholder.jpg';
    document.getElementById('edit-form').style.display = 'block';
    document.getElementById('edit-form').scrollIntoView({ behavior: 'smooth' });
}

// Сохранение редактирования
document.getElementById('edit-form-inner')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const index = parseInt(document.getElementById('edit-index').value);
    
    products[index] = {
        ...products[index],
        name: document.getElementById('edit-name').value,
        price: document.getElementById('edit-price').value,
        category: document.getElementById('edit-category').value,
        description: document.getElementById('edit-description').value,
        specs: document.getElementById('edit-specs').value,
        mainImage: document.getElementById('edit-mainImage').value || '',
        extraImages: document.getElementById('edit-extraImages').value || '',
        video: document.getElementById('edit-video').value || '',
        inStock: document.getElementById('edit-inStock').checked
    };
    
    saveProducts();
    renderAdminProducts();
    document.getElementById('edit-form').style.display = 'none';
    alert('✅ Изменения сохранены!');
});

// Отмена редактирования
document.getElementById('cancel-edit')?.addEventListener('click', function() {
    document.getElementById('edit-form').style.display = 'none';
});

// Превью фото
document.getElementById('mainImage')?.addEventListener('input', function() {
    document.getElementById('mainImage-preview').src = this.value || 'images/placeholder.jpg';
});
document.getElementById('edit-mainImage')?.addEventListener('input', function() {
    document.getElementById('edit-mainImage-preview').src = this.value || 'images/placeholder.jpg';
});

// Инициализация
saveProducts();
renderAdminProducts();