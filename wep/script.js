/**
 * فندق فلفونغ - ملف الجافا سكريبت الرئيسي
 * تصميم تفاعلي حديث وأداء عالي
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ============================================
    // 1. شاشة التحميل
    // ============================================
    const loader = document.getElementById('loader');
    const loaderProgress = document.querySelector('.loader-progress');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 2000);
    });
    
    // ============================================
    // 2. القائمة المتجاوبة (Mobile Menu)
    // ============================================
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : 'auto';
    });
    
    // إغلاق القائمة عند النقر على رابط
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
    
    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // ============================================
    // 3. تغيير خلفية الهيدر عند التمرير
    // ============================================
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // ============================================
    // 4. التمرير السلس للروابط
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ============================================
    // 5. أنيميشن العناصر عند التمرير (Intersection Observer)
    // ============================================
    const animateOnScroll = () => {
        const animatedElements = document.querySelectorAll(
            '.fade-in, .slide-in, .fade-in-up, .facility-card, .room-card, .stat-card, .feature-box, .testimonial-card, .timeline-item'
        );
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // إضافة تأخير متتابع للعناصر المتعددة
                    if (entry.target.classList.contains('facility-card') || 
                        entry.target.classList.contains('room-card')) {
                        const index = Array.from(entry.target.parentElement.children)
                            .indexOf(entry.target);
                        entry.target.style.transitionDelay = `${index * 0.1}s`;
                    }
                    
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        animatedElements.forEach(el => observer.observe(el));
    };
    
    animateOnScroll();
    
    // ============================================
    // 6. عداد الإحصائيات
    // ============================================
    const animateStats = () => {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        const observerOptions = {
            threshold: 0.5
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const finalValue = parseInt(target.getAttribute('data-count'));
                    const duration = 2000;
                    const step = finalValue / (duration / 16);
                    let currentValue = 0;
                    
                    const updateCounter = () => {
                        currentValue += step;
                        if (currentValue < finalValue) {
                            target.textContent = Math.floor(currentValue);
                            requestAnimationFrame(updateCounter);
                        } else {
                            target.textContent = finalValue;
                            
                            // إضافة + للأرقام الكبيرة
                            if (finalValue >= 100) {
                                target.textContent = finalValue >= 1000 
                                    ? `${(finalValue/1000).toFixed(0)}K+` 
                                    : `${finalValue}+`;
                            }
                        }
                    };
                    
                    updateCounter();
                    observer.unobserve(target);
                }
            });
        }, observerOptions);
        
        statNumbers.forEach(stat => observer.observe(stat));
    };
    
    animateStats();
    
    // ============================================
    // 7. زر العودة للأعلى
    // ============================================
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ============================================
    // 8. نموذج الاتصال
    // ============================================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            const formData = new FormData(contactForm);
            
            // محاكاة إرسال البيانات
            submitBtn.innerHTML = '<span>جاري الإرسال...</span><span class="btn-icon">⏳</span>';
            submitBtn.disabled = true;
            
            // جمع البيانات
            const data = Object.fromEntries(formData);
            console.log('بيانات النموذج:', data);
            
            setTimeout(() => {
                // إظهار رسالة النجاح
                showNotification('تم إرسال طلبك بنجاح! سنتواصل معك قريباً.', 'success');
                
                // إعادة تعيين النموذج
                contactForm.reset();
                
                // إعادة الزر لحالته الأصلية
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
    
    // ============================================
    // 9. نظام الإشعارات
    // ============================================
    const showNotification = (message, type = 'info') => {
        // إنشاء عنصر الإشعار
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span class="notification-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close">×</button>
        `;
        
        // إضافة الأنماط
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%) translateY(-100px);
            background: ${type === 'success' ? 'linear-gradient(135deg, #00b894, #00cec9)' : 'linear-gradient(135deg, #667eea, #764ba2)'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 50px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            gap: 1rem;
            z-index: 10000;
            transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            opacity: 0;
            max-width: 90%;
        `;
        
        document.body.appendChild(notification);
        
        // إظهار الإشعار
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(-50%) translateY(0)';
        }, 100);
        
        // إغلاق الإشعار
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: rgba(255,255,255,0.2);
            border: none;
            color: white;
            width: 25px;
            height: 25px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.2rem;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        const hideNotification = () => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(-50%) translateY(-100px)';
            setTimeout(() => notification.remove(), 500);
        };
        
        closeBtn.addEventListener('click', hideNotification);
        
        // الإغلاق التلقائي
        setTimeout(hideNotification, 5000);
    };
    
    // ============================================
    // 10. تأثيرات إضافية على البطاقات
    // ============================================
    const addCardTiltEffect = () => {
        const cards = document.querySelectorAll('.facility-card, .room-card, .testimonial-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    };
    
    addCardTiltEffect();
    
    // ============================================
    // 11. تأثير الكتابة التلقائية للعنوان
    // ============================================
    const typeWriterEffect = () => {
        const heroTitle = document.querySelector('.hero-title span');
        if (!heroTitle) return;
        
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderLeft = '3px solid var(--accent-color)';
        heroTitle.style.paddingLeft = '10px';
        
        let i = 0;
        const type = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(type, 100);
            } else {
                heroTitle.style.borderLeft = 'none';
                heroTitle.style.paddingLeft = '0';
            }
        };
        
        setTimeout(type, 1000);
    };
    
    // typeWriterEffect(); // يمكن تفعيلها إذا أردت تأثير الكتابة
    
    // ============================================
    // 12. نموذج النشرة البريدية
    // ============================================
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            
            if (email) {
                showNotification('تم اشتراكك بنجاح في النشرة البريدية!', 'success');
                newsletterForm.reset();
            }
        });
    }
    
    // ============================================
    // 13. أزرار الحجز
    // ============================================
    const bookButtons = document.querySelectorAll('.room-card .btn');
    
    bookButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const roomCard = btn.closest('.room-card');
            const roomName = roomCard.querySelector('.room-header h3').textContent;
            
            // التمرير إلى نموذج الاتصال
            document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
            
            // تحديد نوع الغرفة في النموذج
            const roomTypeSelect = document.getElementById('room-type');
            if (roomTypeSelect) {
                const roomTypeMap = {
                    'غرفة ديلوكس': 'deluxe',
                    'غرفة كلاسيك': 'classic',
                    'إقامة يومية': 'day'
                };
                roomTypeSelect.value = roomTypeMap[roomName] || '';
            }
            
            showNotification(`تم اختيار ${roomName}. أكمل نموذج الحجز أدناه!`, 'info');
        });
    });
    
    // ============================================
    // 14. تحسين الأداء - Lazy Loading للصور
    // ============================================
    const lazyLoadImages = () => {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    };
    
    lazyLoadImages();
    
    // ============================================
    // 15. عرض الوقت الحالي للترحيب
    // ============================================
    const updateGreeting = () => {
        const hour = new Date().getHours();
        const heroBadge = document.querySelector('.hero-badge');
        
        if (heroBadge) {
            let greeting = 'مرحباً بكم';
            
            if (hour >= 5 && hour < 12) {
                greeting = 'صباح الخير ☀️';
            } else if (hour >= 12 && hour < 17) {
                greeting = 'مساء الخير 🌤️';
            } else if (hour >= 17 && hour < 22) {
                greeting = 'مساء النور 🌙';
            } else {
                greeting = 'طابت ليلتكم 🌟';
            }
            
            heroBadge.textContent = greeting;
        }
    };
    
    updateGreeting();
    
    // ============================================
    // 16. حفظ تفضيلات المستخدم (Local Storage)
    // ============================================
    const saveUserPreference = (key, value) => {
        localStorage.setItem(`volfung_${key}`, value);
    };
    
    const getUserPreference = (key) => {
        return localStorage.getItem(`volfung_${key}`);
    };
    
    // ============================================
    // 17. معالجة الأخطاء
    // ============================================
    window.addEventListener('error', (e) => {
        console.error('حدث خطأ:', e.error);
        // يمكن إضافة كود لإرسال تقرير الخطأ للخادم
    });
    
    // ============================================
    // 18. تهيئة كاملة للموقع
    // ============================================
    console.log('%c🏨 فندق فلفونغ', 'font-size: 20px; color: #667eea; font-weight: bold;');
    console.log('%cتم تحميل الموقع بنجاح!', 'font-size: 14px; color: #00b894;');
    
    // ============================================
    // 19. دعم لوحة المفاتيح
    // ============================================
    document.addEventListener('keydown', (e) => {
        // ESC لإغلاق القائمة
        if (e.key === 'Escape') {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // ============================================
    // 20. تحسين إمكانية الوصول (Accessibility)
    // ============================================
    const improveAccessibility = () => {
        // إضافة ARIA labels للأزرار
        document.querySelectorAll('button').forEach(btn => {
            if (!btn.getAttribute('aria-label')) {
                btn.setAttribute('aria-label', btn.textContent.trim());
            }
        });
        
        // إضافة focus visible للروابط
        document.querySelectorAll('a, button, input, textarea, select').forEach(el => {
            el.addEventListener('focus', () => {
                el.style.outline = '3px solid var(--gradient-start)';
                el.style.outlineOffset = '2px';
            });
            
            el.addEventListener('blur', () => {
                el.style.outline = 'none';
            });
        });
    };
    
    improveAccessibility();
    
});

// ============================================
// دوال مساعدة إضافية
// ============================================

// دالة لإضافة كلاس عند التمرير
const addScrollClass = (selector, className, offset = 0) => {
    const element = document.querySelector(selector);
    if (!element) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > element.offsetTop - offset) {
            element.classList.add(className);
        } else {
            element.classList.remove(className);
        }
    });
};

// دالة لحساب المسافة بين عنصرين
const getDistance = (el1, el2) => {
    const rect1 = el1.getBoundingClientRect();
    const rect2 = el2.getBoundingClientRect();
    
    return Math.sqrt(
        Math.pow(rect1.left - rect2.left, 2) + 
        Math.pow(rect1.top - rect2.top, 2)
    );
};

// تصدير الدوال للاستخدام الخارجي إذا لزم الأمر
window.VolfungUtils = {
    showNotification,
    saveUserPreference,
    getUserPreference,
    addScrollClass
};