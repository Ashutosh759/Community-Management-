// User data (simulating logged-in user)
let currentUser = {
    name: 'Ashutosh',
    avatar: 'A',
    greeting: 'Good evening,'
};

// Sample posts data
let posts = [
    {
        id: 1,
        category: 'Intros & Networking',
        categoryIcon: '➕',
        author: 'Delete Me',
        authorAvatar: 'Sg',
        time: '27 minutes ago',
        title: "I don't trust Bettermode.....",
        content: "Yeah I don't trust Bettermode, I can't contact them, and I am locked out of my Bettermode account, I no longer have access to my Bettermode account and I can't shut down my own websites because of it. I was lucky to be able to be logged into this community site, but other than that, I have no control over my Bettermode account and it can easily hacked into. Yeah I don't trust Bettermode at all!",
        likes: 0,
        comments: [],
        isPinned: false,
        followed: false
    },
    {
        id: 2,
        category: 'Ask the Community',
        categoryIcon: '💬',
        author: 'Samuel John',
        authorAvatar: 'SJ',
        authorEmoji: '👋',
        time: 'an hour ago',
        title: "Remove icons for 'likes' and 'comments' in Article block?",
        content: "I have turned off all comments and likes for my articles, but the article block in my space still shows the icons for likes and comments.\n\nWhat am I doing wrong?!",
        likes: 0,
        upvotes: 0,
        comments: [],
        isPinned: false,
        followed: false
    }
];

// Leaderboard data
const leaderboardData = [
    { rank: 1, name: 'Eli L', avatar: 'EL', score: 43, color: '#f59e0b' },
    { rank: 2, name: 'Kimberly Weidner', avatar: 'KW', score: 32, color: '#8b5cf6' },
    { rank: 3, name: 'Pietro', avatar: 'P', score: 28, color: '#ec4899' },
    { rank: 4, name: 'Julian Buck', avatar: 'J', score: 22, color: '#22c55e' },
    { rank: 5, name: 'Martijn Meijer', avatar: 'MM', score: 19, color: '#f97316' },
    { rank: 6, name: 'Sophie Marcil', avatar: 'SM', score: 17, color: '#14b8a6' },
    { rank: 7, name: 'Paige Dahlman', avatar: 'PD', score: 16, color: '#06b6d4' },
    { rank: 8, name: 'Iman Farasat', avatar: 'IF', score: 13, color: '#3b82f6' },
    { rank: 9, name: 'Curtis Garrison', avatar: 'CG', score: 13, color: '#a855f7' },
    { rank: 10, name: 'Delete Me', avatar: 'Sg', score: 12, color: '#84cc16' }
];

// Load likes from localStorage
function loadLikes() {
    const savedLikes = localStorage.getItem('feedLikes');
    if (savedLikes) {
        const likesData = JSON.parse(savedLikes);
        posts.forEach(post => {
            const savedPost = likesData.find(p => p.id === post.id);
            if (savedPost) {
                if (post.upvotes !== undefined) {
                    post.upvotes = savedPost.upvotes || 0;
                    post.upvoted = savedPost.upvoted || false;
                } else {
                    post.likes = savedPost.likes || 0;
                    post.liked = savedPost.liked || false;
                }
            }
        });
    }
}

// Load comments from localStorage
function loadComments() {
    const savedComments = localStorage.getItem('feedComments');
    if (savedComments) {
        const commentsData = JSON.parse(savedComments);
        posts.forEach(post => {
            if (commentsData[post.id]) {
                post.comments = commentsData[post.id];
            }
        });
    }
}

// Save comments to localStorage
function saveComments() {
    const commentsData = {};
    posts.forEach(post => {
        if (post.comments.length > 0) {
            commentsData[post.id] = post.comments;
        }
    });
    localStorage.setItem('feedComments', JSON.stringify(commentsData));
}

// Load followed posts from localStorage
function loadFollowedPosts() {
    const savedFollowed = localStorage.getItem('followedPosts');
    if (savedFollowed) {
        const followedData = JSON.parse(savedFollowed);
        posts.forEach(post => {
            post.followed = followedData.includes(post.id);
        });
    }
}

// Save followed posts to localStorage
function saveFollowedPosts() {
    const followedData = posts.filter(post => post.followed).map(post => post.id);
    localStorage.setItem('followedPosts', JSON.stringify(followedData));
}

// Save likes to localStorage
function saveLikes() {
    const likesData = posts.map(post => {
        if (post.upvotes !== undefined) {
            return {
                id: post.id,
                upvotes: post.upvotes,
                upvoted: post.upvoted
            };
        } else {
            return {
                id: post.id,
                likes: post.likes,
                liked: post.liked
            };
        }
    });
    localStorage.setItem('feedLikes', JSON.stringify(likesData));
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadLikes();
    loadComments();
    loadFollowedPosts();
    updateUserProfile();
    renderLeaderboard();
    renderPosts();
    setupEventListeners();
    updateGreeting();
});

// Update user profile
function updateUserProfile() {
    document.getElementById('userAvatar').textContent = currentUser.avatar;
    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileGreeting').textContent = currentUser.greeting;
}

// Update greeting based on time
function updateGreeting() {
    const hour = new Date().getHours();
    let greeting = 'Good evening,';
    
    if (hour < 12) {
        greeting = 'Good morning,';
    } else if (hour < 18) {
        greeting = 'Good afternoon,';
    }
    
    currentUser.greeting = greeting;
    document.getElementById('profileGreeting').textContent = greeting;
}

// Render leaderboard
function renderLeaderboard() {
    const leaderboardList = document.getElementById('leaderboardList');
    leaderboardList.innerHTML = '';
    
    leaderboardData.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'leaderboard-item';
        itemEl.innerHTML = `
            <div class="lb-rank">${item.rank}</div>
            <div class="lb-avatar" style="background: ${item.color}">${item.avatar}</div>
            <div class="lb-name">${item.name}</div>
            <div class="lb-score">${item.score}</div>
        `;
        leaderboardList.appendChild(itemEl);
    });
}

// Render posts
function renderPosts() {
    const postsContainer = document.getElementById('postsContainer');
    const pinnedPost = document.getElementById('pinnedPost');
    
    // Clear containers
    postsContainer.innerHTML = '';
    pinnedPost.innerHTML = '';
    
    // Find pinned post
    const pinned = posts.find(post => post.isPinned);
    if (pinned) {
        pinnedPost.innerHTML = createPostHTML(pinned, true);
        pinnedPost.classList.remove('empty');
    } else {
        pinnedPost.classList.add('empty');
    }
    
    // Render all posts
    posts.forEach(post => {
        if (!post.isPinned) {
            const postEl = document.createElement('div');
            postEl.innerHTML = createPostHTML(post, false);
            postsContainer.appendChild(postEl.firstElementChild);
        }
    });
}

// Create post HTML
function createPostHTML(post, isPinnedView) {
    const hasUpvotes = post.upvotes !== undefined;
    const likeIcon = hasUpvotes ? '↑' : '♡';
    const likeText = hasUpvotes ? 'Upvote' : 'Love';
    const likeCount = hasUpvotes ? post.upvotes : post.likes;
    
    return `
        <div class="post-card" data-post-id="${post.id}">
            <div class="post-header">
                <div class="post-header-left">
                    <div class="author-avatar">${post.authorAvatar}</div>
                    <div class="post-author-info">
                        <div class="post-category">
                            <span class="category-icon">${post.categoryIcon}</span>
                            <span>${post.category}</span>
                        </div>
                        <div class="author-name">${post.author} ${post.authorEmoji || ''}</div>
                        <div class="post-meta">${post.time}</div>
                    </div>
                </div>
                <div class="post-actions-menu">
                    <button class="menu-btn" onclick="toggleMenu(${post.id})">⋯</button>
                    <div class="dropdown-menu" id="menu-${post.id}">
                        <div class="dropdown-item pin" onclick="togglePin(${post.id})">
                            ${post.isPinned ? '📌 Unpin' : '📌 Pin post'}
                        </div>
                        <div class="dropdown-item" onclick="sharePost(${post.id})">🔗 Share</div>
                        <div class="dropdown-item" onclick="reportPost(${post.id})">⚠️ Report</div>
                    </div>
                </div>
            </div>
            
            <h3 class="post-title">${post.title}</h3>
            <div class="post-content">${post.content}</div>
            
            <div class="post-footer">
                <button class="post-btn ${likeCount > 0 ? 'active' : ''}" onclick="toggleLike(${post.id})">
                    <span class="icon">${likeIcon}</span>
                    <span>${likeText}</span>
                    ${likeCount > 0 ? `<span>${likeCount}</span>` : ''}
                </button>
                <button class="post-btn" onclick="toggleComments(${post.id})">
                    <span class="icon">💬</span>
                    <span>Comment</span>
                    ${post.comments.length > 0 ? `<span>${post.comments.length}</span>` : ''}
                </button>
                <button class="post-btn ${post.followed ? 'followed' : ''}" onclick="followPost(${post.id})">
                    <span class="icon">🔔</span>
                    <span>${post.followed ? 'Followed' : 'Follow'}</span>
                </button>
                <button class="post-btn" onclick="sharePost(${post.id})">
                    <span class="icon">↗</span>
                    <span>Share</span>
                </button>
            </div>
            
            <div class="comment-section" id="comments-${post.id}" style="display: none;">
                <div class="comment-input-container">
                    <div class="comment-avatar">${currentUser.avatar}</div>
                    <div class="comment-input-wrapper">
                        <textarea 
                            class="comment-input" 
                            placeholder="What are your thoughts?"
                            id="comment-input-${post.id}"
                            rows="1"
                        ></textarea>
                        <div class="comment-actions" style="display: none;" id="comment-actions-${post.id}">
                            <button class="comment-btn cancel" onclick="cancelComment(${post.id})">Cancel</button>
                            <button class="comment-btn" onclick="submitComment(${post.id})">Comment</button>
                        </div>
                    </div>
                </div>
                <div class="comments-list" id="comments-list-${post.id}">
                    ${post.comments.map(comment => createCommentHTML(comment)).join('')}
                </div>
            </div>
        </div>
    `;
}

// Create comment HTML
function createCommentHTML(comment) {
    return `
        <div class="comment">
            <div class="comment-avatar">${comment.avatar}</div>
            <div class="comment-content">
                <div class="comment-header">
                    <span class="comment-author">${comment.author}</span>
                    <span class="comment-time">${comment.time}</span>
                </div>
                <div class="comment-text">${comment.text}</div>
            </div>
        </div>
    `;
}

// Setup event listeners
function setupEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Leaderboard tabs
    document.querySelectorAll('.lb-tab').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.lb-tab').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // View profile button
    const viewProfileBtn = document.querySelector('.view-profile-btn');
    if (viewProfileBtn) {
        viewProfileBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'profile.html';
        });
    }
    
    // Comment input focus
    document.addEventListener('focus', function(e) {
        if (e.target.classList.contains('comment-input')) {
            const postId = e.target.id.split('-')[2];
            document.getElementById(`comment-actions-${postId}`).style.display = 'flex';
        }
    }, true);
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.post-actions-menu')) {
            document.querySelectorAll('.dropdown-menu').forEach(menu => {
                menu.classList.remove('show');
            });
        }
    });
}

// Toggle menu
function toggleMenu(postId) {
    const menu = document.getElementById(`menu-${postId}`);
    const allMenus = document.querySelectorAll('.dropdown-menu');
    
    allMenus.forEach(m => {
        if (m !== menu) m.classList.remove('show');
    });
    
    menu.classList.toggle('show');
}

// Toggle pin
function togglePin(postId) {
    const post = posts.find(p => p.id === postId);
    
    // Unpin all other posts
    posts.forEach(p => {
        if (p.id !== postId) p.isPinned = false;
    });
    
    // Toggle current post
    post.isPinned = !post.isPinned;
    
    // Close menu
    document.getElementById(`menu-${postId}`).classList.remove('show');
    
    // Re-render
    renderPosts();
}

// Toggle like
function toggleLike(postId) {
    const post = posts.find(p => p.id === postId);
    
    if (post.upvotes !== undefined) {
        if (post.upvoted) {
            post.upvotes--;
            post.upvoted = false;
        } else {
            post.upvotes++;
            post.upvoted = true;
        }
    } else {
        if (post.liked) {
            post.likes--;
            post.liked = false;
        } else {
            post.likes++;
            post.liked = true;
        }
    }
    
    saveLikes();
    renderPosts();
}

// Toggle comments
function toggleComments(postId) {
    const commentsSection = document.getElementById(`comments-${postId}`);
    const isVisible = commentsSection.style.display !== 'none';
    
    commentsSection.style.display = isVisible ? 'none' : 'block';
    
    if (!isVisible) {
        // Focus on comment input
        setTimeout(() => {
            document.getElementById(`comment-input-${postId}`).focus();
        }, 100);
    }
}

// Submit comment
function submitComment(postId) {
    const input = document.getElementById(`comment-input-${postId}`);
    const commentText = input.value.trim();
    
    if (!commentText) return;
    
    const post = posts.find(p => p.id === postId);
    const newComment = {
        author: currentUser.name,
        avatar: currentUser.avatar,
        time: 'Just now',
        text: commentText
    };
    
    post.comments.push(newComment);
    
    // Save comments to localStorage
    saveComments();
    
    // Clear input
    input.value = '';
    document.getElementById(`comment-actions-${postId}`).style.display = 'none';
    
    // Re-render
    renderPosts();
    
    // Show comments section
    document.getElementById(`comments-${postId}`).style.display = 'block';
}

// Cancel comment
function cancelComment(postId) {
    const input = document.getElementById(`comment-input-${postId}`);
    input.value = '';
    document.getElementById(`comment-actions-${postId}`).style.display = 'none';
    input.blur();
}

// Follow post
function followPost(postId) {
    const post = posts.find(p => p.id === postId);
    post.followed = !post.followed;
    
    // Save to localStorage
    saveFollowedPosts();
    
    // Re-render
    renderPosts();
}

// Share post
function sharePost(postId) {
    alert('Share functionality would open a share dialog here.');
}

// Report post
function reportPost(postId) {
    alert('Report functionality would open a report dialog here.');
}
