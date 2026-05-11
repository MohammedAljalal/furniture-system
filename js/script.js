document.addEventListener('DOMContentLoaded', () => {
    // Sticky Navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }
    });

    // Mobile Menu
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Hero Slider
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;

    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        if(dots[index]) dots[index].classList.add('active');
    };

    const nextSlide = () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    };

    if (slides.length > 0) {
        slideInterval = setInterval(nextSlide, 5000);

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                clearInterval(slideInterval);
                currentSlide = index;
                showSlide(currentSlide);
                slideInterval = setInterval(nextSlide, 5000);
            });
        });
    }

    // Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-animate').forEach(el => {
        observer.observe(el);
    });
    // Global Broken Image Handler
    const handleBrokenImage = (img) => {
        // Fallback image
        img.src = 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80';
        const parent = img.parentElement;
        if(parent && parent.classList.contains('img-loader-container')) {
            parent.classList.add('loaded');
        }
    };

    const lazyImages = document.querySelectorAll('img');
    lazyImages.forEach(img => {
        const parent = img.parentElement;
        // Check if already loaded
        if (img.complete) {
            if (img.naturalWidth === 0) {
                // Image is broken
                handleBrokenImage(img);
            } else if (parent && parent.classList.contains('img-loader-container')) {
                parent.classList.add('loaded');
            }
        } else {
            // Wait for load/error
            img.addEventListener('load', () => {
                if (parent && parent.classList.contains('img-loader-container')) {
                    parent.classList.add('loaded');
                }
            });
            img.addEventListener('error', () => {
                handleBrokenImage(img);
            });
        }
    });

    // Enhanced Auto-Scrolling Carousels with Drag Support
    const setupCarousel = (trackSelector) => {
        const track = document.querySelector(trackSelector);
        if (!track) return;
        
        let items = Array.from(track.children);
        if(items.length <= 1) return;
        
        let currentIndex = 0;
        let isDragging = false;
        let startPos = 0;
        let currentTranslate = 0;
        let prevTranslate = 0;
        let animationID;
        let autoScrollTimer;
        
        const getVisibleItemsCount = () => window.innerWidth > 992 ? 3 : (window.innerWidth > 576 ? 2 : 1);
        
        const updateCarousel = () => {
            let itemWidth = items[0].getBoundingClientRect().width;
            let gap = parseInt(window.getComputedStyle(track).gap) || 0;
            let moveAmount = itemWidth + gap;
            
            if (currentIndex > items.length - getVisibleItemsCount()) {
                currentIndex = 0;
            } else if (currentIndex < 0) {
                currentIndex = items.length - getVisibleItemsCount();
            }
            
            currentTranslate = currentIndex * moveAmount; // RTL
            track.style.transition = 'transform 0.5s ease-out';
            track.style.transform = `translateX(${currentTranslate}px)`;
            prevTranslate = currentTranslate;
        };

        const startAutoScroll = () => {
            autoScrollTimer = setInterval(() => {
                currentIndex++;
                updateCarousel();
            }, 3000);
        };

        const stopAutoScroll = () => {
            clearInterval(autoScrollTimer);
        };

        track.addEventListener('mouseenter', stopAutoScroll);
        track.addEventListener('mouseleave', startAutoScroll);

        // Drag functionality
        const dragStart = (e) => {
            isDragging = true;
            startPos = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
            track.style.transition = 'none';
            stopAutoScroll();
            // RTL means inverted drag direction
        };

        const dragAction = (e) => {
            if (!isDragging) return;
            const currentPosition = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
            const diff = currentPosition - startPos;
            track.style.transform = `translateX(${prevTranslate + diff}px)`;
        };

        const dragEnd = (e) => {
            isDragging = false;
            const currentPosition = e.type.includes('mouse') ? e.pageX : e.changedTouches[0].clientX;
            const diff = currentPosition - startPos;
            
            // If moved more than 50px, change slide
            if (Math.abs(diff) > 50) {
                if (diff > 0) { // Dragged right
                    currentIndex++; 
                } else { // Dragged left
                    currentIndex--;
                }
            }
            updateCarousel();
            startAutoScroll();
        };

        track.addEventListener('mousedown', dragStart);
        track.addEventListener('mousemove', dragAction);
        window.addEventListener('mouseup', dragEnd);

        track.addEventListener('touchstart', dragStart);
        track.addEventListener('touchmove', dragAction);
        window.addEventListener('touchend', dragEnd);

        startAutoScroll();
    };

    setupCarousel('.offers-grid.carousel-track');
    setupCarousel('.offers-grid.carousel-track');
    setupCarousel('.product-grid.carousel-track');



    // 2. Form Validation (Contact Form)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const errorContainer = document.getElementById('form-errors');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            errorContainer.style.display = 'none';
            errorContainer.innerHTML = '';
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();
            
            let errors = [];
            
            if (name.length < 3) errors.push('الاسم يجب أن يكون 3 أحرف على الأقل.');
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('البريد الإلكتروني غير صالح.');
            if (phone.length < 9) errors.push('رقم الهاتف غير صالح.');
            if (message.length < 10) errors.push('الرسالة يجب أن تكون 10 أحرف على الأقل.');
            
            if (errors.length > 0) {
                errorContainer.innerHTML = errors.join('<br>');
                errorContainer.style.display = 'block';
            } else {
                // Success
                const notification = document.getElementById('notification');
                if(notification) {
                    notification.classList.add('show');
                    setTimeout(() => notification.classList.remove('show'), 3000);
                }
                contactForm.reset();
            }
        });
    }

    // 3. Dynamic Services Generation (Array to DOM)
    const servicesGrid = document.getElementById('servicesGrid');
    if (servicesGrid) {
        const services = [
            { icon: 'fa-truck-fast', title: 'توصيل مجاني', desc: 'نوفر خدمة التوصيل المجاني لجميع طلباتك داخل المملكة لضمان راحتك.' },
            { icon: 'fa-tools', title: 'تركيب احترافي', desc: 'فريق متخصص من الفنيين لتركيب الأثاث بدقة واحترافية عالية في منزلك.' },
            { icon: 'fa-headset', title: 'خدمة العملاء', desc: 'دعم فني متواصل على مدار الساعة للرد على استفساراتكم وحل أي مشكلة.' },
            { icon: 'fa-shield-halved', title: 'ضمان شامل', desc: 'نقدم ضماناً شاملاً على كافة المنتجات يصل إلى 5 سنوات لراحة بالك.' },
            { icon: 'fa-palette', title: 'استشارات تصميم', desc: 'جلسات استشارية مجانية مع مصممي الديكور لمساعدتك في اختيار الأنسب.' },
            { icon: 'fa-money-bill-wave', title: 'أسعار تنافسية', desc: 'نضمن لك أفضل الأسعار مع خيارات تقسيط ميسرة تناسب ميزانيتك.' }
        ];

        let htmlContent = '';
        services.forEach(service => {
            htmlContent += `
                <div class="service-card scroll-animate">
                    <i class="fa-solid ${service.icon}"></i>
                    <h3>${service.title}</h3>
                    <p style="color: var(--text-muted);">${service.desc}</p>
                </div>
            `;
        });
        servicesGrid.innerHTML = htmlContent;
    }
});
