// LinkedIn Clone JavaScript

// Sample post data
const postsData = [
    {
        id: 1,
        author: {
            name: "Sarah Chen",
            title: "Product Manager at Google",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
        },
        content: "Excited to share insights from our recent product launch! 🚀 The importance of user feedback in shaping product development cannot be overstated. Here are 5 key lessons we learned...",
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        time: "3h",
        likes: 124,
        comments: 15,
        shares: 8,
        liked: false
    },
    {
        id: 2,
        author: {
            name: "David Park",
            title: "Engineering Director at Microsoft",
            avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
        },
        content: "Amazing conference today! The future of AI in software development is incredibly exciting. Key takeaways from today's sessions...",
        image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        time: "5h",
        likes: 89,
        comments: 23,
        shares: 12,
        liked: false
    },
    {
        id: 3,
        author: {
            name: "Michael Johnson",
            title: "Senior Software Engineer at TechCorp",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
        },
        content: "Just completed a fascinating project using React and TypeScript! The developer experience has improved tremendously with these modern tools. Here's what I learned about building scalable applications...",
        image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        time: "1h",
        likes: 156,
        comments: 28,
        shares: 19,
        liked: true
    }
];

// Navigation functionality
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all nav items and pages
            navItems.forEach(nav => nav.classList.remove('active'));
            pages.forEach(page => page.classList.remove('active'));
            
            // Add active class to clicked nav item
            item.classList.add('active');
            
            // Show corresponding page
            const targetPage = item.getAttribute('data-page');
            const targetPageElement = document.getElementById(targetPage + '-page');
            if (targetPageElement) {
                targetPageElement.classList.add('active');
            }
        });
    });
}

// Generate posts
function generatePosts() {
    const postsContainer = document.getElementById('posts-container');
    postsContainer.innerHTML = '';

    postsData.forEach(post => {
        const postElement = createPostElement(post);
        postsContainer.appendChild(postElement);
    });
}

// Create post element
function createPostElement(post) {
    const article = document.createElement('article');
    article.className = 'post';
    article.innerHTML = `
        <div class="post-header">
            <img src="${post.author.avatar}" alt="${post.author.name}" class="post-avatar">
            <div class="post-author">
                <h4>${post.author.name}</h4>
                <p>${post.author.title}</p>
                <div class="post-time">${post.time} • 🌍</div>
            </div>
        </div>
        <div class="post-content">
            <div class="post-text">${post.content}</div>
            ${post.image ? `<img src="${post.image}" alt="Post image" class="post-image">` : ''}
            <div class="post-stats">
                <div class="post-reactions">
                    <div class="reaction-icons">
                        <div class="reaction-icon like-icon">👍</div>
                        <div class="reaction-icon love-icon">❤️</div>
                    </div>
                    <span id="likes-${post.id}">${post.likes} reactions</span>
                </div>
                <div class="post-engagement">
                    <span>${post.comments} comments</span>
                    <span>${post.shares} shares</span>
                </div>
            </div>
            <div class="post-actions">
                <button class="post-action like-btn ${post.liked ? 'liked' : ''}" data-post-id="${post.id}" onclick="toggleLike(${post.id})">
                    👍 Like
                </button>
                <button class="post-action" onclick="openComments(${post.id})">
                    💬 Comment
                </button>
                <button class="post-action" onclick="sharePost(${post.id})">
                    🔄 Share
                </button>
                <button class="post-action" onclick="sendPost(${post.id})">
                    📤 Send
                </button>
            </div>
        </div>
    `;
    return article;
}

// Toggle like functionality
function toggleLike(postId) {
    const post = postsData.find(p => p.id === postId);
    const likeBtn = document.querySelector(`[data-post-id="${postId}"]`);
    const likesSpan = document.getElementById(`likes-${postId}`);
    
    if (post.liked) {
        post.likes--;
        post.liked = false;
        likeBtn.classList.remove('liked');
    } else {
        post.likes++;
        post.liked = true;
        likeBtn.classList.add('liked');
    }
    
    likesSpan.textContent = `${post.likes} reactions`;
}

// Post modal functionality
function openPostModal() {
    const modal = document.getElementById('post-modal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePostModal() {
    const modal = document.getElementById('post-modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function createPost() {
    const textarea = document.querySelector('#post-modal textarea');
    const content = textarea.value.trim();
    
    if (content) {
        const newPost = {
            id: postsData.length + 1,
            author: {
                name: "Michael Johnson",
                title: "Senior Software Engineer at TechCorp",
                avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
            },
            content: content,
            time: "now",
            likes: 0,
            comments: 0,
            shares: 0,
            liked: false
        };
        
        postsData.unshift(newPost);
        generatePosts();
        textarea.value = '';
        closePostModal();
        
        // Show success message
        showNotification('Post created successfully!');
    }
}

// Comment functionality
function openComments(postId) {
    showNotification(`Opening comments for post ${postId}`);
}

// Share functionality
function sharePost(postId) {
    showNotification(`Sharing post ${postId}`);
}

// Send functionality
function sendPost(postId) {
    showNotification(`Sending post ${postId}`);
}

// Notification system
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification-toast';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 70px;
        right: 20px;
        background: #0a66c2;
        color: white;
        padding: 12px 20px;
        border-radius: 4px;
        font-size: 14px;
        z-index: 1001;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Connect button functionality
function initConnectButtons() {
    const connectBtns = document.querySelectorAll('.connect-btn');
    connectBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.textContent === 'Connect') {
                btn.textContent = 'Pending';
                btn.style.background = '#666';
                btn.style.borderColor = '#666';
                btn.style.color = 'white';
                showNotification('Connection request sent!');
            }
        });
    });
}

// Job filters functionality
function initJobFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            showNotification(`Filtering jobs: ${btn.textContent}`);
        });
    });
}

// Apply button functionality
function initApplyButtons() {
    const applyBtns = document.querySelectorAll('.apply-btn');
    applyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.textContent === 'Apply') {
                btn.textContent = 'Applied';
                btn.style.background = '#666';
                showNotification('Application submitted successfully!');
            }
        });
    });
}

// Message functionality
function initMessageButtons() {
    const messageBtns = document.querySelectorAll('.message-btn');
    messageBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Switch to messaging page
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
            
            document.querySelector('[data-page="messaging"]').classList.add('active');
            document.getElementById('messaging-page').classList.add('active');
            
            showNotification('Switched to messaging');
        });
    });
}

// Close modal when clicking outside
function initModalCloseOnOutsideClick() {
    const modal = document.getElementById('post-modal');
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closePostModal();
        }
    });
}

// Keyboard shortcuts
function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Escape to close modal
        if (e.key === 'Escape') {
            closePostModal();
        }
        
        // Ctrl/Cmd + / to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === '/') {
            e.preventDefault();
            document.querySelector('.search-input').focus();
        }
    });
}

// Chat functionality
function initChatFunctionality() {
    const chatItems = document.querySelectorAll('.chat-item');
    chatItems.forEach(item => {
        item.addEventListener('click', () => {
            chatItems.forEach(chat => chat.classList.remove('active'));
            item.classList.add('active');
        });
    });
    
    // Send message functionality
    const chatInput = document.querySelector('.chat-input input');
    const sendBtn = document.querySelector('.chat-input button');
    
    function sendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            const messagesContainer = document.querySelector('.chat-messages');
            const messageElement = document.createElement('div');
            messageElement.className = 'message sent';
            messageElement.innerHTML = `
                <p>${message}</p>
                <small>Just now</small>
            `;
            messagesContainer.appendChild(messageElement);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
            chatInput.value = '';
            
            showNotification('Message sent!');
        }
    }
    
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

// Initialize search functionality
function initSearch() {
    const searchInput = document.querySelector('.search-input');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length > 2) {
            showNotification(`Searching for: ${query}`);
        }
    });
}

// Smooth scrolling for long content
function initSmoothScrolling() {
    // Add smooth scrolling to any anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Add loading states
function addLoadingStates() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(btn => {
        if (btn.classList.contains('apply-btn') || btn.classList.contains('connect-btn')) {
            btn.addEventListener('click', () => {
                const originalText = btn.textContent;
                btn.textContent = 'Loading...';
                btn.disabled = true;
                
                setTimeout(() => {
                    btn.disabled = false;
                    if (btn.classList.contains('apply-btn')) {
                        btn.textContent = 'Applied';
                        btn.style.background = '#666';
                    } else if (btn.classList.contains('connect-btn')) {
                        btn.textContent = 'Pending';
                        btn.style.background = '#666';
                        btn.style.borderColor = '#666';
                        btn.style.color = 'white';
                    }
                }, 1000);
            });
        }
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    generatePosts();
    initConnectButtons();
    initJobFilters();
    initApplyButtons();
    initMessageButtons();
    initModalCloseOnOutsideClick();
    initKeyboardShortcuts();
    initChatFunctionality();
    initSearch();
    initSmoothScrolling();
    addLoadingStates();
    
    console.log('LinkedIn Clone initialized successfully!');
});

// Export functions for global access
window.toggleLike = toggleLike;
window.openPostModal = openPostModal;
window.closePostModal = closePostModal;
window.createPost = createPost;
window.openComments = openComments;
window.sharePost = sharePost;
window.sendPost = sendPost;