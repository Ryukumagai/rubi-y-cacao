// Selector de tamaños
document.querySelectorAll('.producto-sizes').forEach(sizeGroup => {
    const buttons = sizeGroup.querySelectorAll('.size-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            buttons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const product = this.dataset.product;
            const size = this.dataset.size;
            updatePrice(product, size, this);
        });
    });
});

function updatePrice(product, size, button) {
    const prices = {
        'doreva': { '4': 35000, '8': 65000, '12': 89000 },
        'rubiela': { '4': 25000, '8': 45000, '12': 59000 },
        'velore': { '4': 30000, '8': 55000, '12': 75000 }
    };
    
    const price = prices[product][size];
    const card = button.closest('.producto-card');
    const priceElement = card.querySelector('.price');
    const unitElement = card.querySelector('.price-unit');
    
    priceElement.textContent = `$${price.toLocaleString('es-CO')}`;
    unitElement.textContent = `/ caja x${size}`;
}

// WhatsApp desde los botones de producto
function pedirWhatsApp(producto, cantidad) {
    const mensaje = `¡Hola! Me interesa pedir una caja de ${producto} x${cantidad} unidades. ¿Podrían darme más información?`;
    const numero = '573222130526';
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
}

// WhatsApp desde el botón flotante
function abrirWhatsAppFlotante() {
    const mensaje = '¡Hola! Me interesa conocer más sobre Rubi & Cacao. ¿Podrían darme información?';
    const numero = '573222130526';
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
}

// Formulario de contacto
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
    this.reset();
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});