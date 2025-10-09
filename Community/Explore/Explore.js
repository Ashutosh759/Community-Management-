// Posts data with like tracking
let postsData = {
    whatsnew: [
        { id: 'wn1', likes: 12, liked: false },
        { id: 'wn2', likes: 41, liked: false },
        { id: 'wn3', likes: 20, liked: false }
    ],
    discussions: [
        { id: 'disc1', likes: 14, liked: false },
        { id: 'disc2', likes: 12, liked: false },
        { id: 'disc3', likes: 11, liked: false }
    ]
};

// Load likes from localStorage
function loadLikes() {
    const savedLikes = localStorage.getItem('exploreLikes');
    if (savedLikes) {
        const likesData = JSON.parse(savedLikes);
        Object.keys(postsData).forEach(category => {
            postsData[category].forEach(post => {
                const savedPost = likesData.find(p => p.id === post.id);
                if (savedPost) {
                    post.likes = savedPost.likes;
                    post.liked = savedPost.liked;
                }
            });
        });
    }
}

// Save likes to localStorage
function saveLikes() {
    const allPosts = [];
    Object.keys(postsData).forEach(category => {
        allPosts.push(...postsData[category]);
    });
    localStorage.setItem('exploreLikes', JSON.stringify(allPosts));
}

// Update like display
function updateLikeDisplay(postId, likes, liked) {
    const statElements = document.querySelectorAll(`[data-post-id="${postId}"]`);
    statElements.forEach(stat => {
        const icon = stat.querySelector('.icon');
        const count = stat.querySelector('.count');
        
        if (icon && count) {
            if (liked) {
                icon.textContent = '♥';
                icon.style.color = '#ef4444';
                stat.classList.add('liked');
            } else {
                icon.textContent = '♡';
                icon.style.color = '#888';
                stat.classList.remove('liked');
            }
            count.textContent = likes;
        }
    });
}

// Toggle like
function toggleLike(postId) {
    let post = null;
    Object.keys(postsData).forEach(category => {
        const found = postsData[category].find(p => p.id === postId);
        if (found) post = found;
    });
    
    if (post) {
        if (post.liked) {
            post.likes--;
            post.liked = false;
        } else {
            post.likes++;
            post.liked = true;
        }
        saveLikes();
        updateLikeDisplay(postId, post.likes, post.liked);
    }
}

// Tab functionality
document.addEventListener('DOMContentLoaded', function() {
    // Load likes on page load
    loadLikes();
    
    // Initialize like displays
    Object.keys(postsData).forEach(category => {
        postsData[category].forEach(post => {
            updateLikeDisplay(post.id, post.likes, post.liked);
        });
    });
    
    // Handle tab switching
    const tabs = document.querySelectorAll('.tab');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs in the same section
            const parentSection = this.closest('.feed-section');
            const sectionTabs = parentSection.querySelectorAll('.tab');
            
            sectionTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Here you can add logic to filter/change content based on tab
            const tabType = this.getAttribute('data-tab');
            console.log(`Switched to ${tabType} tab`);
            
            // You can implement content filtering here
            // For example, show/hide different cards based on the selected tab
        });
    });

    // Handle card interactions
    const postCards = document.querySelectorAll('.post-card, .discussion-card');
    
    postCards.forEach(card => {
        card.addEventListener('click', function() {
            console.log('Card clicked');
            // Add your card click logic here
            // For example, navigate to the full post or open a modal
        });
    });

    // Handle video card clicks
    const videoCards = document.querySelectorAll('.video-card');
    
    videoCards.forEach(card => {
        card.addEventListener('click', function() {
            console.log('Video card clicked');
            // Add your video card click logic here
            // For example, open video player or navigate to video page
        });
    });

    // Handle navigation items
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all nav items
            navItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Get the navigation text
            const navText = this.querySelector('span:last-child').textContent;
            console.log(`Navigating to: ${navText}`);
            
            // Add your navigation logic here
        });
    });

    // Like/Heart functionality
    const likeButtons = document.querySelectorAll('.stat .icon');
    
    likeButtons.forEach(button => {
        if (button.textContent === '♡') {
            button.addEventListener('click', function(e) {
                e.stopPropagation(); // Prevent card click event
                
                // Toggle heart
                if (this.textContent === '♡') {
                    this.textContent = '♥';
                    this.style.color = '#ef4444';
                    
                    // Increment count
                    const countElement = this.nextElementSibling;
                    const currentCount = parseInt(countElement.textContent);
                    countElement.textContent = currentCount + 1;
                } else {
                    this.textContent = '♡';
                    this.style.color = '#888';
                    
                    // Decrement count
                    const countElement = this.nextElementSibling;
                    const currentCount = parseInt(countElement.textContent);
                    countElement.textContent = currentCount - 1;
                }
            });
        }
    });

    // Mobile sidebar toggle (for responsive design)
    const createMobileToggle = () => {
        if (window.innerWidth <= 640) {
            let toggleBtn = document.querySelector('.mobile-toggle');
            
            if (!toggleBtn) {
                toggleBtn = document.createElement('button');
                toggleBtn.className = 'mobile-toggle';
                toggleBtn.innerHTML = '☰';
                toggleBtn.style.cssText = `
                    position: fixed;
                    top: 20px;
                    left: 20px;
                    z-index: 1001;
                    background: #1a1a1a;
                    border: none;
                    color: #fff;
                    width: 40px;
                    height: 40px;
                    border-radius: 8px;
                    font-size: 20px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                `;
                document.body.appendChild(toggleBtn);
                
                toggleBtn.addEventListener('click', function() {
                    const sidebar = document.querySelector('.sidebar');
                    sidebar.classList.toggle('open');
                });
                
                // Close sidebar when clicking outside
                document.addEventListener('click', function(e) {
                    const sidebar = document.querySelector('.sidebar');
                    const toggleBtn = document.querySelector('.mobile-toggle');
                    
                    if (sidebar.classList.contains('open') && 
                        !sidebar.contains(e.target) && 
                        !toggleBtn.contains(e.target)) {
                        sidebar.classList.remove('open');
                    }
                });
            }
        }
    };

    createMobileToggle();
    window.addEventListener('resize', createMobileToggle);

    // Smooth scroll for "View all" links
    const viewAllLinks = document.querySelectorAll('.view-all');
    
    viewAllLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('View all clicked');
            // Add your "view all" logic here
            // For example, navigate to a dedicated page or load more content
        });
    });

    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards
    const allCards = document.querySelectorAll('.post-card, .discussion-card, .video-card');
    allCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});
