// User data
let currentUser = {
    name: 'Ashutosh',
    avatar: 'A',
    tagline: 'Add tagline',
    joinDate: 'October 2025'
};

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadUserProfile();
    loadUserStats();
    setupEventListeners();
});

// Load user profile
function loadUserProfile() {
    document.getElementById('profileAvatar').textContent = currentUser.avatar;
    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileTagline').textContent = currentUser.tagline;
}

// Load user stats
function loadUserStats() {
    // Get stats from localStorage
    const feedLikes = JSON.parse(localStorage.getItem('feedLikes') || '[]');
    const feedComments = JSON.parse(localStorage.getItem('feedComments') || '{}');
    const followedPosts = JSON.parse(localStorage.getItem('followedPosts') || '[]');
    
    // Calculate stats
    const likesCount = feedLikes.filter(post => post.liked || post.upvoted).length;
    let commentsCount = 0;
    Object.values(feedComments).forEach(comments => {
        commentsCount += comments.length;
    });
    
    // Update UI
    document.getElementById('postsCount').textContent = '0'; // Would need to track user's posts
    document.getElementById('commentsCount').textContent = commentsCount;
    document.getElementById('likesCount').textContent = likesCount;
    document.getElementById('followingCount').textContent = followedPosts.length;
}

// Setup event listeners
function setupEventListeners() {
    // Tab switching
    document.querySelectorAll('.profile-tab').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.profile-tab').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const tab = this.dataset.tab;
            loadTabContent(tab);
        });
    });
    
    // Edit profile button
    document.querySelector('.edit-profile-btn').addEventListener('click', function() {
        alert('Edit profile functionality would open an edit dialog here.');
    });
}

// Load tab content
function loadTabContent(tab) {
    const tabContent = document.getElementById('tabContent');
    
    switch(tab) {
        case 'activity':
            tabContent.innerHTML = `
                <div class="activity-section">
                    <h3>Recent Activity</h3>
                    <div class="activity-list">
                        <div class="activity-item">
                            <div class="activity-icon">💬</div>
                            <div class="activity-details">
                                <p>You commented on a post</p>
                                <span class="activity-time">Recently</span>
                            </div>
                        </div>
                        <div class="activity-item">
                            <div class="activity-icon">♡</div>
                            <div class="activity-details">
                                <p>You liked several posts</p>
                                <span class="activity-time">Today</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            break;
        case 'posts':
            tabContent.innerHTML = `
                <div class="activity-section">
                    <h3>Your Posts</h3>
                    <div class="activity-list">
                        <div class="activity-item">
                            <div class="activity-icon">📝</div>
                            <div class="activity-details">
                                <p>No posts yet. Start sharing your thoughts!</p>
                                <span class="activity-time">Get started</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            break;
        case 'comments':
            tabContent.innerHTML = `
                <div class="activity-section">
                    <h3>Your Comments</h3>
                    <div class="activity-list" id="userCommentsList">
                        ${renderUserComments()}
                    </div>
                </div>
            `;
            break;
        case 'about':
            tabContent.innerHTML = `
                <div class="activity-section">
                    <h3>About</h3>
                    <div class="activity-list">
                        <div class="activity-item">
                            <div class="activity-icon">👤</div>
                            <div class="activity-details">
                                <p><strong>Member since:</strong> ${currentUser.joinDate}</p>
                            </div>
                        </div>
                        <div class="activity-item">
                            <div class="activity-icon">🌟</div>
                            <div class="activity-details">
                                <p><strong>Bio:</strong> Add your bio to tell others about yourself</p>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            break;
    }
}

// Render user comments
function renderUserComments() {
    const feedComments = JSON.parse(localStorage.getItem('feedComments') || '{}');
    let html = '';
    
    let hasComments = false;
    Object.entries(feedComments).forEach(([postId, comments]) => {
        comments.forEach(comment => {
            if (comment.author === currentUser.name) {
                hasComments = true;
                html += `
                    <div class="activity-item">
                        <div class="activity-icon">💬</div>
                        <div class="activity-details">
                            <p>${comment.text}</p>
                            <span class="activity-time">${comment.time}</span>
                        </div>
                    </div>
                `;
            }
        });
    });
    
    if (!hasComments) {
        html = `
            <div class="activity-item">
                <div class="activity-icon">💬</div>
                <div class="activity-details">
                    <p>No comments yet. Join the conversation!</p>
                    <span class="activity-time">Get started</span>
                </div>
            </div>
        `;
    }
    
    return html;
}
