// Interactive Logic for synexus Static Architecture
document.addEventListener('DOMContentLoaded', () => {
    // 1. Modal Logic (Registration Popup)
    const modal = document.getElementById('registrationModal');
    const heroBtn = document.getElementById('heroApplyBtn');
    const footerBtn = document.getElementById('footerApplyBtn');
    const closeBtn = document.getElementById('closeModal');

    const openModal = () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scroll
    };

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scroll
    };

    if (heroBtn) heroBtn.addEventListener('click', openModal);
    if (footerBtn) footerBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // 2. Ripple Effect for Interactive Elements
    document.querySelectorAll('button, .btn-primary, .btn-secondary, .btn-cta, .faq-item').forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripples = document.createElement('span');
            ripples.className = 'ripple-span';
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            this.appendChild(ripples);
            
            setTimeout(() => {
                ripples.remove();
            }, 600);
        });
    });

    // 3. FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const toggleIcon = item.querySelector('.material-symbols-outlined');
        const answer = item.querySelector('.faq-answer');
        
        item.addEventListener('click', () => {
            const isOpen = answer.classList.contains('active');
            
            // Close other items
            faqItems.forEach(otherItem => {
                const otherAnswer = otherItem.querySelector('.faq-answer');
                const otherIcon = otherItem.querySelector('.material-symbols-outlined');
                if (otherAnswer && otherAnswer !== answer) {
                    otherAnswer.classList.remove('active');
                    otherAnswer.style.maxHeight = '0px';
                    otherAnswer.style.opacity = '0';
                    otherAnswer.style.marginTop = '0px';
                    if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
                }
            });

            if (!isOpen) {
                answer.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
                answer.style.opacity = '1';
                answer.style.marginTop = '1.5rem';
                if (toggleIcon) toggleIcon.style.transform = 'rotate(180deg)';
            } else {
                answer.classList.remove('active');
                answer.style.maxHeight = '0px';
                answer.style.opacity = '0';
                answer.style.marginTop = '0px';
                if (toggleIcon) toggleIcon.style.transform = 'rotate(0deg)';
            }
        });
    });

    // 4. Scroll Reveal Logic
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-hidden').forEach(el => {
        observer.observe(el);
    });

    // 5. Kinetic Parallax Blobs
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.015;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.015;
        
        const blobs = document.querySelectorAll('.kinetic-blob');
        blobs.forEach((blob, index) => {
            const multiplier = (index + 1) * 0.5;
            blob.style.transform = `translate(${moveX * multiplier}px, ${moveY * multiplier}px)`;
        });
    });
});
