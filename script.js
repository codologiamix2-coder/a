// === Интерактив с заголовком ===
const headerTitle = document.querySelector('.logo h1');
headerTitle.addEventListener('click', function () {
    const message = [
        'Добро пожаловать в мото гараж!',
        'Быстро купи себе транспорт',
        'Купите мотоцикл, квадроцикл или снегоход'
    ];
    const randomIndex = Math.floor(Math.random() * message.length);
    this.textContent = message[randomIndex];
});

let h1clickCount = 0;
headerTitle.addEventListener('click', function () {
    h1clickCount++;
    if (h1clickCount === 20) {
        alert('Спасибо за посещение нашего магазина!');
        h1clickCount = 0;
    }
});

// === Данные для кнопки "Подробнее" ===
const productdetails = [
    ['легкий мотоцикл', 'средний мотоцикл', 'полно размерный мотоцикл'],
    ['питбайк', 'легкий и красивый питбайк'],
    ['СРЕДНИЙ 300 КУБОВ'],
    ['ДОРОГАЯ ФИГНЯ'],
    ['ЛУЧШИЙ МОТОЦИКЛ'],
    ['МОТОЦИКЛ ПРОСТО ЛЕГЕНДАРНЫЙ'],
    ['ЗЕЛЕНЫЙ КОТИК'],
    ['ДОРОГАЯ ПОТДЕЛКА'],
    ['КАНАДА ХУЖЕ СССР'],
    ['ЛЕГЕНДА'],
    ['кот только снежный'],
    ['спортивный снегоход']
];

document.querySelectorAll('.product-card').forEach(function(card, i) {
    const info = card.querySelector('.product-info');
    const footer = card.querySelector('.product-footer');
    if (!info || !footer) return;

    // Удаляем скрытую кнопку "Подробнее", если она есть (чтобы не дублировать)
    const hiddenBtn = footer.querySelector('.details-btn[style*="display:none"]');
    if (hiddenBtn) hiddenBtn.remove();

    const detailsDiv = document.createElement('div');
    detailsDiv.className = 'product-details';
    detailsDiv.style.display = 'none';
    detailsDiv.style.padding = '10px';
    detailsDiv.style.margin = '10px 0';
    detailsDiv.style.background = '#f0f0f0';
    detailsDiv.style.borderRadius = '8px';
    detailsDiv.innerHTML = '<div>' + (productdetails[i] || productdetails[0]).map(item => `<div>${item}</div>`).join('') + '</div>';
    info.insertBefore(detailsDiv, footer);

    const btn = document.createElement('button');
    btn.className = 'details-btn';
    btn.textContent = 'Подробнее';
    footer.insertBefore(btn, footer.querySelector('.add-to-cart-btn'));

    let isVisible = false;
    btn.addEventListener('click', function () {
        isVisible = !isVisible;
        detailsDiv.style.display = isVisible ? 'block' : 'none';
        btn.textContent = isVisible ? 'Скрыть' : 'Подробнее';
    });
});

// === Кнопка "наверх" ===
const scrollTopBtn = document.createElement('button');
scrollTopBtn.textContent = '↑';
scrollTopBtn.style.cssText = 'position: fixed; bottom: 20px; right: 20px; border-radius: 50%; width: 50px; height: 50px; background: #ff0000; color: white; border: none; cursor: pointer; display: none; z-index: 1000; font-size: 30px; transition: all 0.3s;';
document.body.appendChild(scrollTopBtn);
window.addEventListener('scroll', function () {
    scrollTopBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
});
scrollTopBtn.addEventListener('click', function() {
    window.scrollTo({top: 0, behavior: 'smooth'});
});

// === Фильтр по цене (исправлен под data-атрибуты) ===
function filterProducts(filterType) {
    const productsCard = document.querySelectorAll('.product-card');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active'); // подсветка активной кнопки
    
    productsCard.forEach(card => {
        const priceElement = card.querySelector('.price');
        const priceText = priceElement.textContent;
        const price = parseInt(priceText.replace(/\D/g, ''));
        let show = false;
        
        if (filterType === 'all') show = true;
        else if (filterType === 'low') show = price < 600000;
        else if (filterType === 'medium') show = price >= 600000 && price < 1000000;
        else if (filterType === 'high') show = price >= 1000000;
        
        card.style.display = show ? '' : 'none';
    });
}

// Привязываем фильтр к кнопкам через data-атрибут (более надёжно)
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const filter = this.dataset.filter;
        filterProducts(filter);
    });
});

// === КОРЗИНА ===
let cart = [];

function addToCart(productName, price) {
    const item = cart.find(i => i.name === productName);
    if (item) {
        item.quantity++;
    } else {
        cart.push({name: productName, price, quantity: 1});
    }
    updateCart();
    alert(`${productName} добавлен в корзину за ${price} рублей`);
}

function removeFromCart(productName) {
    cart = cart.filter(i => i.name !== productName);
    updateCart();
}

function changeQuantity(productName, delta) {
    const item = cart.find(i => i.name === productName); // find вместо filter
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(productName);
    } else {
        updateCart();
    }
}

function clearCart() {
    cart = [];
    updateCart();
    alert('Корзина очищена');
}

function checkout() {
    if (!cart.length) {
        alert('Корзина пуста');
        return;
    }
    const totalQuantity = cart.reduce((sum, i) => sum + i.quantity, 0);
    const totalprice = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    alert(`Заказ оформлен!\nКоличество товаров: ${totalQuantity}\nНа сумму ${totalprice} рублей`);
    clearCart();
}

function updateCart() {
    const itemsEl = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    const countEl = document.getElementById('cart-count');

    itemsEl.innerHTML = '';

    if (cart.length === 0) {
        itemsEl.innerHTML = '<p class="empty-cart">Корзина пуста</p>';
        totalEl.style.display = 'none';
        countEl.textContent = '0';
        return;
    }

    totalEl.style.display = 'block';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
            <div class="item-name">${item.name}</div>
            <div class="item-price">${item.price} ₽</div>
            <div class="item-quantity">
                <button class="qty-btn" data-action="decr">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" data-action="incr">+</button>
            </div>
            <div class="item-total">${itemTotal} ₽</div>
            <button class="remove-btn">✖</button>
        `;
        
        // Обработчики для кнопок внутри строки
        row.querySelector('[data-action="decr"]').addEventListener('click', () => changeQuantity(item.name, -1));
        row.querySelector('[data-action="incr"]').addEventListener('click', () => changeQuantity(item.name, 1));
        row.querySelector('.remove-btn').addEventListener('click', () => removeFromCart(item.name));
        
        itemsEl.appendChild(row);
    });

    document.getElementById('total-price').textContent = total;
    countEl.textContent = cart.reduce((sum, i) => sum + i.quantity, 0);
}

document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', function() {
       const card = this.closest('.product-card');
       if (!card) return;
       const name = card.querySelector('h3')?.textContent;
       const priceEl = card.querySelector('.price');
       if (!name|| !priceEl) return;
       const price = parseInt(priceEl.textContent.replace(/\D/g, ''));
       addToCart(name, price);
   


    });
});
document.getElementById('clear-cart-btn').addEventListener('click', clearCart);
document.getElementById('checkout-btn').addEventListener('click', checkout);

// Инициализация корзины
updateCart();



function setTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');

        const btn = document.getElementById('theme-switcher');
        if (btn) btn.textContent = '🌞';
    } else {
        document.body.classList.remove('dark-theme');
        const btn = document.getElementById('theme-switcher');
         if (btn) btn.textContent = '🌜';
    }        

    localStorage.setItem('theme', theme);

}


const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
    setTheme('dark');

} else {
    setTheme('light');
}


const themeSwitcher = document.getElementById('theme-switcher');

if (themeSwitcher) {
    themeSwitcher.addEventListener('click', function() {
        const isDark = document.body.classList.contains('dark-theme');
        setTheme(isDark ? 'light' : 'dark');
    });
}

const modal = document.getElementById('order-modal'); // Добавляем модальное окно
const closeModal = document.querySelector('.close-modal'); // Кнопка закрытия модального окна
const cancelOrder = document.getElementById('cancel-order'); // Кнопка отмены заказа
const orderForm = document.getElementById('order-form'); // Форма оформления заказа

function showOrderModal() {
    if (modal) modal.style.display = 'flex'; // Показываем модальное окно
}

function closeOrderModal() {
    if (modal) {
        modal.style.display = 'none'; //скрываем модальное окно
        orderForm?.reset(); // Сбрасываем форму (очищаем поля)
    }
}

if (closeModal) closeModal.addEventListener('click', closeOrderModal);// Добавляем обработчик события нажатия на кнопку закрытия
if (cancelOrder) cancelOrder.addEventListener('click', closeOrderModal);// Добавляем обработчик события нажатия на кнопку отмены заказа

//event - событие
//event.target - элемент, на котором произошло событие
//event.modal-content - модальное окно
window.addEventListener('click', (e) => { // Добавляем обработчик события нажатия на любую часть страницы
    if (e.target === modal) closeOrderModal(); // Если кликнули на модальное окно, то закрываем его

});

function validateCardNumber(card) {
    const cleaned = card.replace(/\s/g, ''); // Удаляем пробелы
    return /^\d{16}$/.test(cleaned); // Проверяем, что введено 16 цифр
}

if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Отменяем отправку формы (по умолчанию)
        const fullname = document.getElementById('fullname').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const address = document.getElementById('address').value.trim();
        const deliveryTime = document.getElemenyById('delivery-time').value.trim();
        const  cardNumber = document.getElemenyById('card-Number').value.trim();


        if (!fullname || !phone || !address || !deliveryTime || !cardNumber) {
            alert('Заполните все поля');
            return;
        }

        const phoneDigits = phone.replace(/\D/g, '');
        if (phoneDigits.length < 11) {
            alert('Номер телефона должен состоять из 11 цифр');
            return;
        }
    



        
        if (!validateCardNumber(cardNumber)) {
            alert('Номер карты должен состоять из 16 цифр');
            return;
            }
        
        const orderData = {
           customer: fullname,
           phone: phone,
           address,
           deliveryTime: deliveryTime ||'как можно скорее',
           cardLast4: cardNumber.replace(/\D/g, '').slice(-4),
           items: cart.map(item => `${i.name} x ${i.quantity} = ${i.price * i.quantity} руб.`).join(','),
           total: cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
        
         



        };

        console.log('Заказ оформлен:', orderData);
        alert(`Заказ оформлен!\n${fullname}, ваш заказ на сумму ${orderData.total}  будет доставлен по адресу ${address}\nC карты ****${orderData.cardLast4} списание выполнено);
        clearCart();    
        closeOrderModal();
    });
}

window.checkout = function() {
    if (cart.length) {
        alert('Корзина пуста');
        return;
    }
    showOrderModal();
};






