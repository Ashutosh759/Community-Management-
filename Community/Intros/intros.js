// Sample posts data
let posts = [
    {
        id: 1,
        author: 'John Smith',
        avatar: 'JS',
        avatarColor: '#667eea',
        title: 'Best MetaTrader Indicators for Smarter Trading',
        excerpt: "MetaTrader, both MT4 and MT5, is one of the most popular platforms among forex and stock traders. Its strength lies not only in its user-friendly design but also in the wide range of indicators ...",
        likes: 0,
        comments: 0,
        liked: false
    },
    {
        id: 2,
        author: 'Sophie Lane',
        avatar: 'SL',
        avatarColor: '#f59e0b',
        title: 'Hello',
        excerpt: "Hi everyone! I'm Sophie Lane, a Product Evangelist at Keploy. I focus on making API testing and test automation easier for development teams, helping them deliver software with greater...",
        likes: 1,
        comments: 0,
        liked: false
    },
    {
        id: 3,
        author: 'Alex Evans',
        avatar: 'AE',
        avatarColor: '#8b5cf6',
        title: 'Is there a way to customize what shows up on the "home" page?',
        excerpt: 'Hi again, sorry if this is a dumb question, but I can\'t seem to find a way to customize what shows up on the home page...? Currently there\'s a sort of stock graphic/banner that says "Hey Buddy,...',
        likes: 2,
        comments: 0,
        liked: false
    },
    {
        id: 4,
        author: 'Maria Garcia',
        avatar: 'MG',
        avatarColor: '#ec4899',
        title: 'Personal Community',
        excerpt: 'Is there a way to create a community similar to this on my own dashboard?',
        likes: 5,
        comments: 5,
        liked: false
    },
    {
        id: 5,
        author: 'Youssef El Deeb',
        avatar: 'YD',
        avatarColor: '#22c55e',
        title: 'Hello and Salam',
        excerpt: 'Hello, This is Youssef El Deeb and we are building a Dubai based nurturing learning community for Arabic recipe creators (on social media) of all levels.',
        likes: 6,
        comments: 2,
        liked: false
    },
    {
        id: 6,
        author: 'Emily Johnson',
        avatar: 'EJ',
        avatarColor: '#06b6d4',
        title: "Hi Everyone. Here's a Little About Me.",
        excerpt: "I'm a community manager with 5 years of experience in building and nurturing online communities. I love connecting people and creating spaces where everyone feels welcome...",
        likes: 8,
        comments: 3,
        liked: false
    }
];

// Load likes from localStorage
function loadLikes() {
    const savedLikes = localStorage.getItem('introsLikes');
    if (savedLikes) {
        const likesData = JSON.parse(savedLikes);
        posts.forEach(post => {
            const savedPost = likesData.find(p => p.id === post.id);
            if (savedPost) {
                post.likes = savedPost.likes;
                post.liked = savedPost.liked;
            }
        });
    }
}

// Save likes to localStorage
function saveLikes() {
    const likesData = posts.map(post => ({
        id: post.id,
        likes: post.likes,
        liked: post.liked
    }));
    localStorage.setItem('introsLikes', JSON.stringify(likesData));
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadLikes();
    loadPosts();
    setupEventListeners();
});

// Load posts
function loadPosts() {
    const container = document.getElementById('postsList');
    container.innerHTML = '';
    
    posts.forEach(post => {
        const card = createPostCard(post);
        container.appendChild(card);
    });
}

// Create post card
function createPostCard(post) {
    const card = document.createElement('div');
    card.className = 'post-card';
    
    const likeIcon = post.liked 
        ? `<svg class="stat-icon filled" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
           </svg>`
        : `<svg class="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
           </svg>`;
    
    card.innerHTML = `
        <div class="post-avatar" style="background: ${post.avatarColor}">
            ${post.avatar}
        </div>
        <div class="post-content">
            <div class="post-header">
                <div>
                    <div class="post-title">${post.title}</div>
                    <div class="post-author">${post.author}</div>
                </div>
            </div>
            <p class="post-excerpt">${post.excerpt}</p>
            <div class="post-stats">
                <div class="stat-item ${post.liked ? 'liked' : ''}" data-post-id="${post.id}" data-action="like">
                    ${likeIcon}
                    <span>${post.likes}</span>
                </div>
                <div class="stat-item">
                    <svg class="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                    </svg>
                    <span>${post.comments}</span>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Setup event listeners
function setupEventListeners() {
    // Add discussion button
    const addDiscussionBtn = document.getElementById('addDiscussionBtn');
    const modal = document.getElementById('addDiscussionModal');
    const closeModal = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelBtn');
    const submitBtn = document.getElementById('submitBtn');
    const introInput = document.getElementById('introInput');
    
    // Open modal
    addDiscussionBtn.addEventListener('click', () => {
        modal.classList.add('active');
    });
    
    // Close modal
    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
        clearModalInputs();
    });
    
    cancelBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        clearModalInputs();
    });
    
    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            clearModalInputs();
        }
    });
    
    // Submit discussion
    submitBtn.addEventListener('click', () => {
        const title = document.getElementById('discussionTitle').value.trim();
        const content = document.getElementById('discussionContent').value.trim();
        
        if (title && content) {
            addNewPost(title, content);
            modal.classList.remove('active');
            clearModalInputs();
        } else {
            alert('Please fill in both title and content');
        }
    });
    
    // Quick input
    introInput.addEventListener('click', () => {
        modal.classList.add('active');
    });
    
    // Like button delegation
    document.getElementById('postsList').addEventListener('click', (e) => {
        const likeBtn = e.target.closest('[data-action="like"]');
        if (likeBtn) {
            const postId = parseInt(likeBtn.dataset.postId);
            toggleLike(postId);
        }
    });
}

// Clear modal inputs
function clearModalInputs() {
    document.getElementById('discussionTitle').value = '';
    document.getElementById('discussionContent').value = '';
}

// Add new post
function addNewPost(title, content) {
    const newPost = {
        id: posts.length + 1,
        author: 'Ashutosh',
        avatar: 'A',
        avatarColor: '#6366f1',
        title: title,
        excerpt: content.substring(0, 150) + (content.length > 150 ? '...' : ''),
        likes: 0,
        comments: 0,
        liked: false
    };
    
    posts.unshift(newPost);
    saveLikes();
    loadPosts();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Toggle like
function toggleLike(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        if (post.liked) {
            post.likes--;
            post.liked = false;
        } else {
            post.likes++;
            post.liked = true;
        }
        saveLikes();
        loadPosts();
    }
}
