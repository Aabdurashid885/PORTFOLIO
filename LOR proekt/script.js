   // Smooth scrolling animation
   const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationDelay = '0.2s';
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe all elements with fade-in class
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Admin panel data storage
let adminCredentials = {
    username: 'admin',
    password: 'lor2025'
};

let customers = [
    {
        id: 1,
        name: 'Alisher Karimov',
        phone: '+998 90 123-45-67',
        email: 'alisher@gmail.com',
        message: 'Quloq og\'rig\'i haqida konsultatsiya kerak',
        date: '2025-01-15'
    },
    {
        id: 2,
        name: 'Malika Usmanova',
        phone: '+998 91 234-56-78',
        email: 'malika@mail.ru',
        message: 'Burun tiqilib qolgan, nafas ololmayapman',
        date: '2025-01-14'
    },
    {
        id: 3,
        name: 'Bobur Toshmatov',
        phone: '+998 93 345-67-89',
        email: 'bobur@yahoo.com',
        message: 'Tomoq og\'rib, ovoz chiqmayapti',
        date: '2025-01-13'
    }
];

// Form submission
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const newCustomer = {
        id: Date.now(),
        name: formData.get('name'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        message: formData.get('message'),
        date: new Date().toISOString().split('T')[0]
    };
    
    customers.push(newCustomer);
    alert('Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog\'lanamiz.');
    this.reset();
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});