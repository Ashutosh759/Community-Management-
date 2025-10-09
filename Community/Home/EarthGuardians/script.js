// DOM Elements
const sidebar = document.querySelector('.sidebar');
const sectionHeaders = document.querySelectorAll('.section-header');
const sidebarItems = document.querySelectorAll('.sidebar-item');
const navLinks = document.querySelectorAll('.nav-link');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeSidebar();
    initializeNavigation();
    initializeResponsive();
    initializeDropdowns();
    initializeProfilePage();
});

// Dropdown functionality
function initializeDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('.nav-link');
        const menu = dropdown.querySelector('.dropdown-menu');
        
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close all other dropdowns
            dropdowns.forEach(otherDropdown => {
                if (otherDropdown !== dropdown) {
                    otherDropdown.querySelector('.dropdown-menu').classList.remove('show');
                }
            });
            
            // Toggle current dropdown
            menu.classList.toggle('show');
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown')) {
            dropdowns.forEach(dropdown => {
                dropdown.querySelector('.dropdown-menu').classList.remove('show');
            });
        }
    });
}

// Sidebar functionality
function initializeSidebar() {
    // Handle collapsible sections
    sectionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const section = this.parentElement;
            const items = section.querySelector('.section-items');
            const chevron = this.querySelector('i');
            
            if (items) {
                items.style.display = items.style.display === 'none' ? 'block' : 'none';
                chevron.style.transform = chevron.style.transform === 'rotate(180deg)' ? 'rotate(0deg)' : 'rotate(180deg)';
            }
        });
    });

    // Highlight active item based on current path and allow navigation
    const currentPath = location.pathname.split('/').pop() || 'index.html';
    sidebarItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href && href === currentPath) {
            sidebarItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        }
        // subtle click animation without preventing navigation
        item.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => { this.style.transform = 'scale(1)'; }, 150);
        });
    });

    // Initialize sections as expanded
    const sectionItems = document.querySelectorAll('.section-items');
    sectionItems.forEach(items => {
        items.style.display = 'block';
    });
}

// Navigation functionality
function initializeNavigation() {
    // Handle top navigation dropdowns
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Simulate dropdown functionality
            const dropdown = this.querySelector('.fas.fa-chevron-down');
            if (dropdown) {
                dropdown.style.transform = dropdown.style.transform === 'rotate(180deg)' ? 'rotate(0deg)' : 'rotate(180deg)';
            }
        });
    });

    // Handle navigation icons
    const searchIcon = document.querySelector('.fa-search');
    const bellIcon = document.querySelector('.fa-bell');
    const addBtn = document.querySelector('.add-btn');
    const avatar = document.querySelector('.avatar');

    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            showNotification('Search functionality coming soon!');
        });
    }

    if (bellIcon) {
        bellIcon.addEventListener('click', function() {
            showNotification('No new notifications');
        });
    }

    if (addBtn) {
        addBtn.addEventListener('click', function() {
            showNotification('Create new content');
        });
    }

    if (avatar) {
        avatar.addEventListener('click', function() {
            window.location.href = 'profile.html';
        });
    }
}

// Responsive functionality
function initializeResponsive() {
    // Mobile menu toggle (for smaller screens)
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.style.display = 'none';
    
    // Add mobile menu button styles
    const mobileMenuStyles = `
        .mobile-menu-btn {
            position: fixed;
            top: 15px;
            left: 15px;
            z-index: 1002;
            background: #4CAF50;
            color: white;
            border: none;
            width: 40px;
            height: 40px;
            border-radius: 8px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 16px;
        }
        
        @media (max-width: 768px) {
            .mobile-menu-btn {
                display: flex !important;
            }
        }
    `;
    
    // Add styles to head
    const styleSheet = document.createElement('style');
    styleSheet.textContent = mobileMenuStyles;
    document.head.appendChild(styleSheet);
    
    // Add mobile menu button to page
    document.body.appendChild(mobileMenuBtn);
    
    // Mobile menu functionality
    mobileMenuBtn.addEventListener('click', function() {
        sidebar.classList.toggle('open');
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        }
    });

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            sidebar.classList.remove('open');
        }
    });
}

// Utility functions
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Add notification styles
    const notificationStyles = `
        .notification {
            position: fixed;
            top: 80px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            z-index: 1003;
            font-size: 14px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            transform: translateX(100%);
            transition: transform 0.3s ease;
        }
        
        .notification.show {
            transform: translateX(0);
        }
    `;
    
    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'notification-styles';
        styleSheet.textContent = notificationStyles;
        document.head.appendChild(styleSheet);
    }
    
    // Add notification to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Hide notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Smooth scroll for anchor links
function smoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize smooth scrolling
smoothScroll();

// Profile page functionality
function initializeProfilePage() {
    const profileTabs = document.querySelectorAll('.profile-tab');
    
    profileTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            profileTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
        });
    });
}

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add hover effects for goal cards
document.addEventListener('DOMContentLoaded', function() {
    const goalCards = document.querySelectorAll('.goal-card');
    
    goalCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
        });
    });
});

// Add parallax effect to hero images
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroImages = document.querySelectorAll('.hero-image img');
    
    heroImages.forEach(img => {
        const rate = scrolled * -0.5;
        img.style.transform = `translateY(${rate}px)`;
    });
});

// Help Section Scrolling Functionality
function initializeHelpSection() {
    const opportunitiesScroll = document.querySelector('.opportunities-scroll');
    const scrollButton = document.querySelector('.scroll-button');
    
    if (opportunitiesScroll && scrollButton) {
        // Handle scroll button click
        scrollButton.addEventListener('click', function() {
            const scrollAmount = 370; // Width of card + gap
            opportunitiesScroll.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
        
        // Show/hide scroll button based on scroll position
        function updateScrollButton() {
            const maxScroll = opportunitiesScroll.scrollWidth - opportunitiesScroll.clientWidth;
            if (opportunitiesScroll.scrollLeft >= maxScroll - 10) {
                scrollButton.style.opacity = '0.5';
                scrollButton.style.pointerEvents = 'none';
            } else {
                scrollButton.style.opacity = '1';
                scrollButton.style.pointerEvents = 'auto';
            }
        }
        
        // Initial check
        updateScrollButton();
        
        // Update on scroll
        opportunitiesScroll.addEventListener('scroll', updateScrollButton);
        
        // Update on resize
        window.addEventListener('resize', updateScrollButton);
    }
    
    // Add click functionality to opportunity cards
    const opportunityCards = document.querySelectorAll('.opportunity-card');
    opportunityCards.forEach(card => {
        card.addEventListener('click', function() {
            showNotification('Volunteer opportunity details coming soon!');
        });
    });
    
    // Add click functionality to browse link
    const browseLink = document.querySelector('.browse-link');
    if (browseLink) {
        browseLink.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Browse all opportunities feature coming soon!');
        });
    }
}

// Add intersection observer for animations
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

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.goal-card, .mission-card, .welcome-section, .about-section, .help-section');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Initialize help section
    initializeHelpSection();
});
