document.addEventListener('DOMContentLoaded', () => {
    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            // Animate hamburger to cross
            const spans = mobileBtn.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -7px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // Close mobile menu when clicking a link
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const spans = mobileBtn.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });

    // Gallery Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const products = document.querySelectorAll('.product-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            products.forEach(product => {
                if (filterValue === 'all' || product.getAttribute('data-category') === filterValue) {
                    product.style.display = 'flex';
                    // Slight animation delay for staggered effect could be added here
                    setTimeout(() => {
                        product.style.opacity = '1';
                        product.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    product.style.opacity = '0';
                    product.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        product.style.display = 'none';
                    }, 300); // Wait for transition
                }
            });
        });
    });

    // Ensure CSS transitions work with filter
    products.forEach(p => {
        p.style.transition = 'opacity 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease';
    });

    // Contact Form Stub
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;

            btn.textContent = 'Sending...';
            btn.disabled = true;

            // Simulate network request
            setTimeout(() => {
                alert('Thank you for contacting us! We will get back to you shortly.');
                contactForm.reset();
                btn.textContent = originalText;
                btn.disabled = false;
            }, 1000);
        });
    }

    // Order Now Button Stubs
    const orderBtns = document.querySelectorAll('.btn-order');
    orderBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productName = e.target.closest('.card-body').querySelector('.product-title').textContent;
            alert(`You clicked Order Now for: ${productName}. This would open a WhatsApp chat or checkout page.`);
        });
    });

    // Editable elements (save to localstorage)
    const editableElements = document.querySelectorAll('.editable');
    editableElements.forEach(el => {
        // Load saved value if exists
        const saved = localStorage.getItem(el.id);
        if (saved) {
            el.textContent = saved;
        }

        // Save value on blur
        el.addEventListener('blur', function () {
            localStorage.setItem(this.id, this.textContent);
        });

        // Save value on enter key
        el.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.blur();
            }
        });
    });

    // Editable Images (File Upload to Base64 in LocalStorage)
    const editableImages = document.querySelectorAll('.editable-img');

    // Create a hidden file input for images
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.style.display = 'none';
    document.body.appendChild(fileInput);

    let currentImgElement = null;

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file && currentImgElement) {
            const reader = new FileReader();
            reader.onload = function (event) {
                const base64Src = event.target.result;
                currentImgElement.src = base64Src;

                try {
                    localStorage.setItem(currentImgElement.id, base64Src);
                } catch (err) {
                    alert('Storage limit exceeded! Image will display for this session but may not save. Consider making images smaller.');
                }
            };
            reader.readAsDataURL(file);
        }
        // Reset so same file can be selected again if needed
        e.target.value = '';
    });

    editableImages.forEach(img => {
        // Load saved src
        const savedSrc = localStorage.getItem(img.id);
        if (savedSrc) {
            img.src = savedSrc;
        }

        // Click to change image
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => {
            currentImgElement = img;
            fileInput.click();
        });
    });
});
