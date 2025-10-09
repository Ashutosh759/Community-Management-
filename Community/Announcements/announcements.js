// Sample announcements data
let allAnnouncements = [
    {
        id: 1,
        author: 'Mo Malayeri',
        avatar: 'MM',
        title: 'August 2025: Improvements & Fixes',
        excerpt: "New Enhancements Zapier: Draft & Schedule Support: You can now draft and schedule posts using the Zapier integration, giving you more control and flexibility when automating content creation. Cookie...",
        likes: 12,
        comments: 3,
        liked: false,
        color: '#667eea'
    },
    {
        id: 2,
        author: 'Ali Shabani',
        avatar: 'AS',
        title: 'Introducing Polls 🗳️',
        excerpt: "We're thrilled to announce that Polls are now live in Bettermode! This has been the most requested and wishlisted feature from our community, and we're excited to finally deliver it. Whether you're...",
        likes: 41,
        comments: 40,
        liked: false,
        color: '#f59e0b'
    },
    {
        id: 3,
        author: 'Farzad Shafiei',
        avatar: 'FS',
        title: 'Smarter, Trusted, and More Configurable Search 🔍',
        excerpt: "When we launched our enhanced AI-powered search with Ask AI, it transformed how members discover answers in your community. Since then, we've seen how powerful this tool can be, especially in...",
        likes: 20,
        comments: 11,
        liked: false,
        color: '#8b5cf6'
    },
    {
        id: 4,
        author: 'Jacob Wilson',
        avatar: 'JW',
        title: 'Introducing Drafts & Scheduled Posts 📝✨',
        excerpt: "We're excited to roll out the Drafts & Scheduled Posts feature, a long-awaited upgrade that gives your team full control over when and how content goes live in your community. This has been one of the...",
        likes: 47,
        comments: 23,
        liked: false,
        color: '#ec4899'
    },
    {
        id: 5,
        author: 'Sarah Chen',
        avatar: 'SC',
        title: 'May 2025: Platform Improvements & Fixes ⚡',
        excerpt: "New Features & Enhancements Accessibility Compliance: Community pages are now compliant with WCAG 2.1 AA, aligning with the European Accessibility Act and EN 301 549 standards to ensure a mor...",
        likes: 25,
        comments: 1,
        liked: false,
        color: '#22c55e'
    },
    {
        id: 6,
        author: 'David Park',
        avatar: 'DP',
        title: 'April 2025: Platform Improvements & Fixes 🚀',
        excerpt: "New Features & Enhancements Badge Display Order Controls: Admins can now define the order in which badges appear, offering greater customization and clarity in member profiles. Improved Chat...",
        likes: 20,
        comments: 2,
        liked: false,
        color: '#06b6d4'
    },
    {
        id: 7,
        author: 'Emma Rodriguez',
        avatar: 'ER',
        title: 'Introducing the AI-Powered Search & Ask AI ✨',
        excerpt: "We're super excited to introduce two major AI enhancements to help you find the right information faster and more accurately than ever before! 🔍 Enhanced Search – Smarter, Faster, and More...",
        likes: 43,
        comments: 29,
        liked: false,
        color: '#f97316'
    },
    {
        id: 8,
        author: 'Michael Torres',
        avatar: 'MT',
        title: 'Enhanced Chat & Group Messaging! 🚀',
        excerpt: "We're excited to introduce powerful new features to improve communication and collaboration within your Bettermode community. With our latest updates, connecting with your team and members is no...",
        likes: 42,
        comments: 65,
        liked: false,
        color: '#a855f7'
    },
    {
        id: 9,
        author: 'Lisa Anderson',
        avatar: 'LA',
        title: 'Introducing the Email Digest 📧',
        excerpt: "We're excited to announce the release of our Email Digest feature—one of the most requested features by our incredible community! 🎉 This new addition is here to help your members stay...",
        likes: 42,
        comments: 20,
        liked: false,
        color: '#14b8a6'
    },
    {
        id: 10,
        author: 'Ryan Mitchell',
        avatar: 'RM',
        title: 'Improved Homepage Settings for Returning Members and Visitors 🌟',
        excerpt: "We're excited to introduce an enhanced update to homepage settings that gives you greater flexibility in tailoring your community's navigation and user experience! What's new? Conditional homepage...",
        likes: 27,
        comments: 16,
        liked: false,
        color: '#3b82f6'
    }
];

// Load likes from localStorage
function loadLikes() {
    const savedLikes = localStorage.getItem('announcementsLikes');
    if (savedLikes) {
        const likesData = JSON.parse(savedLikes);
        allAnnouncements.forEach(announcement => {
            const savedAnnouncement = likesData.find(a => a.id === announcement.id);
            if (savedAnnouncement) {
                announcement.likes = savedAnnouncement.likes;
                announcement.liked = savedAnnouncement.liked;
            }
        });
    }
}

// Save likes to localStorage
function saveLikes() {
    const likesData = allAnnouncements.map(announcement => ({
        id: announcement.id,
        likes: announcement.likes,
        liked: announcement.liked
    }));
    localStorage.setItem('announcementsLikes', JSON.stringify(likesData));
}

let displayedCount = 4; // Initially show 4 announcements
const loadMoreCount = 3; // Load 3 more each time

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadLikes();
    loadAnnouncements();
    setupEventListeners();
});

// Load announcements
function loadAnnouncements() {
    const container = document.getElementById('announcementsList');
    const showMoreBtn = document.getElementById('showMoreBtn');
    
    // Clear container
    container.innerHTML = '';
    
    // Get announcements to display
    const announcementsToShow = allAnnouncements.slice(0, displayedCount);
    
    // Render announcements
    announcementsToShow.forEach(announcement => {
        const card = createAnnouncementCard(announcement);
        container.appendChild(card);
    });
    
    // Update show more button
    if (displayedCount >= allAnnouncements.length) {
        showMoreBtn.classList.add('hidden');
    } else {
        showMoreBtn.classList.remove('hidden');
    }
}

// Create announcement card
function createAnnouncementCard(announcement) {
    const card = document.createElement('div');
    card.className = 'announcement-card';
    
    const likeIcon = announcement.liked 
        ? `<svg class="stat-icon" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
           </svg>`
        : `<svg class="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
           </svg>`;
    
    card.innerHTML = `
        <div class="announcement-avatar" style="background: ${announcement.color}">
            ${announcement.avatar}
        </div>
        <div class="announcement-content">
            <div class="announcement-header">
                <h3 class="announcement-title" onclick="openAnnouncement(${announcement.id})">${announcement.title}</h3>
                <div class="announcement-stats">
                    <div class="stat-item ${announcement.liked ? 'liked' : ''}" data-announcement-id="${announcement.id}" onclick="event.stopPropagation(); toggleLike(${announcement.id});">
                        ${likeIcon}
                        <span>${announcement.likes}</span>
                    </div>
                    <div class="stat-item">
                        <svg class="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                        </svg>
                        <span>${announcement.comments}</span>
                    </div>
                </div>
            </div>
            <p class="announcement-excerpt" onclick="openAnnouncement(${announcement.id})">${announcement.excerpt}</p>
        </div>
    `;
    
    return card;
}

// Setup event listeners
function setupEventListeners() {
    const showMoreBtn = document.getElementById('showMoreBtn');
    
    showMoreBtn.addEventListener('click', function() {
        displayedCount += loadMoreCount;
        loadAnnouncements();
        
        // Smooth scroll to the new content
        setTimeout(() => {
            const cards = document.querySelectorAll('.announcement-card');
            if (cards.length > displayedCount - loadMoreCount) {
                cards[displayedCount - loadMoreCount].scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'nearest' 
                });
            }
        }, 100);
    });
}

// Toggle like
function toggleLike(announcementId) {
    const announcement = allAnnouncements.find(a => a.id === announcementId);
    if (announcement) {
        if (announcement.liked) {
            announcement.likes--;
            announcement.liked = false;
        } else {
            announcement.likes++;
            announcement.liked = true;
        }
        saveLikes();
        loadAnnouncements();
    }
}

// Open announcement (placeholder function)
function openAnnouncement(id) {
    // In a real application, this would navigate to the announcement detail page
    console.log('Opening announcement:', id);
    // You could navigate to a detail page or open a modal
    // window.location.href = `announcement-detail.html?id=${id}`;
}
