
        // Particles animation
        const particlesContainer = document.getElementById('particles');
        
        function createParticle() {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 20 + 's';
            particle.style.animationDuration = (15 + Math.random() * 10) + 's';
            particlesContainer.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 25000);
        }

        for (let i = 0; i < 30; i++) {
            setTimeout(createParticle, i * 800);
        }

        setInterval(() => {
            if (particlesContainer.children.length < 50) {
                createParticle();
            }
        }, 2000);

        // Scrolling images
        const scrollingContainer = document.getElementById('scrollingImages');
        const imageUrls = [
            'images/Scroll-1.avif',
            'images/Scroll-2.avif',
            'images/Scroll-3.avif',
            'images/Scroll-4.avif',
            'images/Scroll-5.avif',
            'images/Scroll-6.avif',
            'images/Scroll-7.avif',
        ];

        // Duplicate images for seamless loop
        const allImages = [...imageUrls, ...imageUrls];
        allImages.forEach(url => {
            const img = document.createElement('img');
            img.src = url;
            img.alt = 'Community member';
            scrollingContainer.appendChild(img);
        });

        // Card animation on scroll
        const cards = document.querySelectorAll('.card');
        
        const observerOptions = {
            threshold: 0.4,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 200);
                }
            });
        }, observerOptions);

        cards.forEach(card => {
            observer.observe(card);
        });

        // Smooth scroll for nav links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const href = this.getAttribute('href');
                if (href !== '#') {
                    document.querySelector(href)?.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });