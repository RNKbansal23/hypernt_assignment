document.addEventListener('DOMContentLoaded', () => {

    // =============================================
    // ===== SECTION 1: CORE PAGE INTERACTIONS =====
    // =============================================

    // --- Live Viewer Count Simulation ---
    const viewerCountElement = document.getElementById('viewer-count');
    if (viewerCountElement) {
        let currentViewers = parseInt(viewerCountElement.textContent) || 28;
        setInterval(() => {
            const fluctuation = Math.floor(Math.random() * 5) - 2;
            currentViewers += fluctuation;
            if (currentViewers < 15) currentViewers = 15 + Math.floor(Math.random() * 5);
            if (currentViewers > 45) currentViewers = 45 - Math.floor(Math.random() * 5);
            viewerCountElement.textContent = currentViewers;
        }, 3500);
    }

    // --- Product Gallery Thumbnail Logic ---
    const mainImage = document.querySelector('.main-image');
    const thumbnails = document.querySelectorAll('.thumbnail');
    if (mainImage && thumbnails.length > 0) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', () => {
                mainImage.src = thumb.src;
                thumbnails.forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            });
        });
    }

    // =============================================
    // ==== SECTION 2: INTERACTIVE STYLE WALL ======
    // =============================================

    const filterButtons = document.querySelectorAll('.review-tags .tag');
    const reviewCards = document.querySelectorAll('.review-grid .review-card');

    if (filterButtons.length > 0 && reviewCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                const filter = button.dataset.filter;
                reviewCards.forEach(card => {
                    const categories = card.dataset.category.split(' ');
                    if (filter === 'all' || categories.includes(filter)) {
                        card.classList.remove('hide');
                    } else {
                        card.classList.add('hide');
                    }
                });
            });
        });
    }

    // --- Cinematic Review Modal Logic ---
    const modalOverlay = document.getElementById('review-modal-overlay');
    const modalCard = document.getElementById('review-modal-card');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalImageContainer = document.querySelector('.modal-image-container');
    const modalContentContainer = document.querySelector('.modal-content-container');

    if (modalOverlay && modalCard && closeModalBtn) {
        reviewCards.forEach(card => {
            card.addEventListener('click', () => {
                const image = card.querySelector('.review-image')?.src || 'assets/images/default-review.jpg';
                const title = card.querySelector('h4').textContent;
                const body = card.querySelector('.review-text').textContent;
                const author = card.querySelector('.review-author b').textContent;

                document.getElementById('modal-img').src = image;
                document.getElementById('modal-title').textContent = title;
                document.getElementById('modal-body').textContent = body;
                document.getElementById('modal-author-name').textContent = author;

                // The Cinematic Opening Animation
                gsap.set(modalOverlay, { autoAlpha: 1 });
                gsap.fromTo(modalCard, 
                    { x: "-100vw" },
                    { x: "0", duration: 0.7, ease: "power3.out" }
                );
                gsap.from(modalImageContainer, { x: "-100%", duration: 0.8, ease: "power3.out", delay: 0.2 });
                gsap.from(modalContentContainer, { x: "100%", duration: 0.8, ease: "power3.out", delay: 0.2 });
            });
        });

        const closeModal = () => {
            gsap.to(modalCard, { 
                x: "100vw",
                duration: 0.5, 
                ease: "power3.in",
                onComplete: () => {
                    gsap.set(modalOverlay, { autoAlpha: 0 });
                }
            });
        };
        
        closeModalBtn.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', (event) => {
            if (event.target === modalOverlay) {
                closeModal();
            }
        });
    }
});