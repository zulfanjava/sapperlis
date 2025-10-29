// Main JavaScript for Syarikat Air Perlis Website

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Syarikat Air Perlis Website Loaded');
    initializeWebsite();
});

// Initialize website functionality
function initializeWebsite() {
    initializeChat();
    initializeSearch();
    initializeEnhancedSearch();
    initializeStats();
    setupEventListeners();
    checkActivePage();
}

// ===== BANNER NOTICE FUNCTIONALITY =====
function closeBanner() {
    const banner = document.getElementById('bannerNotice');
    if (banner) {
        banner.style.display = 'none';
        // Store in session storage to not show again during this session
        sessionStorage.setItem('bannerClosed', 'true');
    }
}

// Auto-hide banner after 15 seconds
setTimeout(() => {
    if (!sessionStorage.getItem('bannerClosed')) {
        closeBanner();
    }
}, 15000);

// ===== NAVIGATION FUNCTIONS =====
function navigateTo(destination) {
    console.log('Navigating to:', destination);
    
    const pageMap = {
        'utama': '../index.html',
        'sambungan-baru': 'pages/sambungan-baru.html',
        'pemotongan-akaun': 'pages/perkhidmatan.html#pemotongan',
        'status-permohonan': 'pages/status-permohonan.html',
        'cetak-bil': 'pages/semak-bil.html',
        'sejarah-transaksi': 'pages/dashboard.html',
        'kemaskini-maklumat': 'pages/dashboard.html',
        'semak-bil': 'pages/semak-bil.html',
        'bayar-bil': 'pages/bayar-bil.html',
        'hantar-aduan': 'pages/hantar-aduan.html',
        'profil-korporat': 'pages/profil-korporat.html',
        'perkhidmatan': 'pages/perkhidmatan.html',
        'maklumat': 'pages/maklumat-pengguna.html',
        'inovasi': 'pages/inovasi-teknologi.html',
        'galeri': 'pages/galeri.html',
        'staff-portal': 'pages/staff-portal.html',
        'login': 'pages/login.html',
        'hubungi-kami': 'pages/hubungi-kami.html',
        'sitemap': 'pages/sitemap.html',
        'berita': 'pages/maklumat-pengguna.html#berita',
        'maklumat-tarif': 'pages/maklumat-pengguna.html#tarif',
        'notis-gangguan': 'pages/maklumat-pengguna.html#gangguan'
    };

    const targetPage = pageMap[destination];
    
    if (targetPage) {
        // Show loading notification
        showNotification('Membuka halaman...', 'info');
        
        // Redirect to the target page
        setTimeout(() => {
            window.location.href = targetPage;
        }, 500);
    } else {
        showNotification('Halaman sedang dalam pembangunan', 'info');
    }
}

// Set active page in navigation
function checkActivePage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage === 'index.html' && linkHref === '../index.html') ||
            (currentPage.includes(linkHref.replace('pages/', '')) && currentPage !== 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ===== CHAT FUNCTIONALITY =====
let chatOpen = false;

function toggleChat() {
    const chatWindow = document.getElementById('chatWindow');
    const chatToggle = document.querySelector('.chat-toggle');
    
    if (!chatWindow) return;
    
    if (chatWindow.style.display === 'block') {
        chatWindow.style.display = 'none';
        chatOpen = false;
        if (chatToggle) chatToggle.textContent = '💬 Bantuan Segera';
    } else {
        chatWindow.style.display = 'block';
        chatOpen = true;
        if (chatToggle) chatToggle.textContent = '💬 Tutup Chat';
        // Auto-focus on input when chat opens
        setTimeout(() => {
            const chatInput = document.getElementById('chatInput');
            if (chatInput) chatInput.focus();
        }, 100);
    }
}

function initializeChat() {
    const chatMessages = document.getElementById('chatMessages');
    
    // Add welcome message if chat is empty
    if (chatMessages && chatMessages.children.length === 1) {
        setTimeout(() => {
            addBotMessage("Saya di sini untuk membantu anda dengan:");
            setTimeout(() => {
                addBotMessage("• Semak dan bayar bil air");
                setTimeout(() => {
                    addBotMessage("• Buat aduan gangguan bekalan");
                    setTimeout(() => {
                        addBotMessage("• Permohonan perkhidmatan baru");
                        setTimeout(() => {
                            addBotMessage("Sila tanya soalan atau pilih dari pilihan di atas! 😊");
                        }, 500);
                    }, 500);
                }, 500);
            }, 500);
        }, 1000);
    }
}

function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    
    if (message) {
        // Add user message
        addUserMessage(message);
        chatInput.value = '';
        
        // Simulate bot response after delay
        setTimeout(() => {
            generateBotResponse(message);
        }, 1000);
    }
}

function addUserMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    messageDiv.innerHTML = `<strong>Anda:</strong> ${message}`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addBotMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    messageDiv.innerHTML = `<strong>Bot SAP:</strong> ${message}`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateBotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    let response = "";
    
    if (lowerMessage.includes('bil') || lowerMessage.includes('bayar')) {
        response = "Untuk semak atau bayar bil, sila klik butang 'Semak Bil' atau 'Bayar Bil' di halaman utama. Anda perlu log masuk ke akaun anda terlebih dahulu.";
    } else if (lowerMessage.includes('aduan') || lowerMessage.includes('masalah') || lowerMessage.includes('gangguan')) {
        response = "Untuk membuat aduan, sila klik 'Hantar Aduan' di halaman utama. Sila sediakan maklumat seperti alamat penuh, jenis masalah, dan masa kejadian. Untuk kecemasan, hubungi 04-976 1999 (24 jam).";
    } else if (lowerMessage.includes('sambungan') || lowerMessage.includes('baru') || lowerMessage.includes('perkhidmatan')) {
        response = "Untuk permohonan sambungan baru, sila klik 'Sambungan Baru' di bahagian Akses Pantas. Anda perlu mengisi borang dalam talian dan muat naik dokumen yang diperlukan.";
    } else if (lowerMessage.includes('harga') || lowerMessage.includes('tarif') || lowerMessage.includes('kadar')) {
        response = "Kadar tarif air semasa adalah berdasarkan penggunaan. Untuk maklumat terperinci mengenai kadar tarif, sila layari bahagian 'Maklumat Pengguna' → 'Kadar Tarif'.";
    } else if (lowerMessage.includes('waktu') || lowerMessage.includes('operasi') || lowerMessage.includes('buka')) {
        response = "Waktu operasi kaunter: Isnin - Jumaat (8:30 PG - 5:00 PTG). Talian kecemasan beroperasi 24/7 di nombor 04-976 1999.";
    } else if (lowerMessage.includes('login') || lowerMessage.includes('log masuk')) {
        response = "Untuk log masuk, sila klik butang 'Login' di penjuru atas sebelah kanan. Jika anda belum ada akaun, sila daftar terlebih dahulu.";
    } else {
        response = "Maaf, saya tidak faham soalan anda. Sila hubungi talian am kami di 04-976 1234 atau e-mel support@sap.gov.my untuk bantuan lanjut. Atau anda boleh tanya tentang: bil, aduan, sambungan baru, atau kadar tarif.";
    }
    
    addBotMessage(response);
}

// ===== SEARCH FUNCTIONALITY =====
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            if (searchTerm.length > 2) {
                performSearch(searchTerm);
            }
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value.toLowerCase());
            }
        });
    }
}

function performSearch(term) {
    console.log('Searching for:', term);
    
    const searchResults = {
        'bil': { page: 'pages/semak-bil.html', message: 'Membuka halaman semak bil...' },
        'bayar': { page: 'pages/bayar-bil.html', message: 'Membuka halaman bayar bil...' },
        'aduan': { page: 'pages/hantar-aduan.html', message: 'Membuka halaman aduan...' },
        'sambungan': { page: 'pages/sambungan-baru.html', message: 'Membuka halaman sambungan baru...' },
        'login': { page: 'pages/login.html', message: 'Membuka halaman login...' },
        'profil': { page: 'pages/profil-korporat.html', message: 'Membuka halaman profil...' },
        'perkhidmatan': { page: 'pages/perkhidmatan.html', message: 'Membuka halaman perkhidmatan...' },
        'maklumat': { page: 'pages/maklumat-pengguna.html', message: 'Membuka halaman maklumat...' },
        'inovasi': { page: 'pages/inovasi-teknologi.html', message: 'Membuka halaman inovasi...' },
        'galeri': { page: 'pages/galeri.html', message: 'Membuka halaman galeri...' },
        'staff': { page: 'pages/staff-portal.html', message: 'Membuka portal kakitangan...' }
    };

    for (const [keyword, result] of Object.entries(searchResults)) {
        if (term.includes(keyword)) {
            showNotification(result.message, 'info');
            setTimeout(() => {
                window.location.href = result.page;
            }, 1000);
            return;
        }
    }
    
    showNotification('Tiada hasil carian ditemui untuk: ' + term, 'info');
}

// ===== ENHANCED SEARCH FUNCTIONALITY =====
function initializeEnhancedSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        let searchTimeout;
        
        searchInput.addEventListener('input', function(e) {
            clearTimeout(searchTimeout);
            const searchTerm = e.target.value.toLowerCase().trim();
            
            if (searchTerm.length > 2) {
                searchTimeout = setTimeout(() => {
                    showSearchSuggestions(searchTerm);
                }, 300);
            } else {
                hideSearchSuggestions();
            }
        });
        
        // Close suggestions when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.search-bar')) {
                hideSearchSuggestions();
            }
        });
    }
}

function showSearchSuggestions(term) {
    hideSearchSuggestions();
    
    const suggestions = getSearchSuggestions(term);
    if (suggestions.length === 0) return;
    
    const searchBar = document.querySelector('.search-bar');
    const suggestionsDiv = document.createElement('div');
    suggestionsDiv.className = 'search-suggestions';
    suggestionsDiv.innerHTML = suggestions.map(suggestion => `
        <div class="suggestion-item" onclick="selectSuggestion('${suggestion.action}')">
            <span class="suggestion-icon">${suggestion.icon}</span>
            <span class="suggestion-text">${suggestion.text}</span>
        </div>
    `).join('');
    
    searchBar.appendChild(suggestionsDiv);
}

function hideSearchSuggestions() {
    const existing = document.querySelector('.search-suggestions');
    if (existing) {
        existing.remove();
    }
}

function getSearchSuggestions(term) {
    const allSuggestions = [
        { text: 'Semak Bil Air', icon: '📄', action: 'semak-bil' },
        { text: 'Bayar Bil Online', icon: '💳', action: 'bayar-bil' },
        { text: 'Hantar Aduan', icon: '🚨', action: 'hantar-aduan' },
        { text: 'Sambungan Baru', icon: '💧', action: 'sambungan-baru' },
        { text: 'Status Permohonan', icon: '📊', action: 'status-permohonan' },
        { text: 'Kadar Tarif', icon: '💰', action: 'maklumat-tarif' },
        { text: 'Notis Gangguan', icon: '⚠️', action: 'notis-gangguan' },
        { text: 'Login Pelanggan', icon: '👤', action: 'login' },
        { text: 'Portal Kakitangan', icon: '👥', action: 'staff-portal' },
        { text: 'Hubungi Kami', icon: '📞', action: 'hubungi-kami' }
    ];
    
    return allSuggestions.filter(suggestion => 
        suggestion.text.toLowerCase().includes(term) ||
        suggestion.action.toLowerCase().includes(term)
    ).slice(0, 5); // Limit to 5 suggestions
}

function selectSuggestion(action) {
    hideSearchSuggestions();
    navigateTo(action);
}

// ===== FAQ FUNCTIONALITY =====
function toggleFAQ(element) {
    element.classList.toggle('active');
}

// ===== STATISTICS INITIALIZATION =====
function initializeStats() {
    // Simple chart implementation
    const canvas = document.getElementById('usageChart');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        
        // Simple bar chart data
        const data = [45, 52, 48, 60, 55, 65, 58, 62, 70, 65, 58, 52];
        const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'O', 'S', 'O', 'N', 'D'];
        const maxData = Math.max(...data);
        
        // Draw simple bar chart
        const barWidth = 15;
        const spacing = 5;
        const chartHeight = 100;
        const chartWidth = 250;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw bars
        data.forEach((value, index) => {
            const barHeight = (value / maxData) * chartHeight;
            const x = index * (barWidth + spacing) + 10;
            const y = chartHeight - barHeight + 20;
            
            ctx.fillStyle = '#003366';
            ctx.fillRect(x, y, barWidth, barHeight);
            
            // Draw month labels
            ctx.fillStyle = '#666';
            ctx.font = '10px Arial';
            ctx.fillText(months[index], x + 3, chartHeight + 35);
        });
        
        // Draw title
        ctx.fillStyle = '#003366';
        ctx.font = 'bold 12px Arial';
        ctx.fillText('Penggunaan Air 2025 (m³)', 10, 15);
    }
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${getNotificationIcon(type)}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                padding: 1rem;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                border-left: 4px solid #003366;
                z-index: 10000;
                max-width: 350px;
                animation: slideIn 0.3s ease;
            }
            .notification-info { border-left-color: #003366; }
            .notification-warning { border-left-color: #ff9800; }
            .notification-success { border-left-color: #4caf50; }
            .notification-error { border-left-color: #f44336; }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
            .notification-icon { font-size: 1.2rem; }
            .notification-message { flex: 1; font-size: 0.9rem; }
            .notification-close {
                background: none;
                border: none;
                font-size: 1.2rem;
                cursor: pointer;
                color: #666;
            }
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        'info': 'ℹ️',
        'warning': '⚠️',
        'success': '✅',
        'error': '❌'
    };
    return icons[type] || 'ℹ️';
}

// ===== EVENT LISTENERS SETUP =====
function setupEventListeners() {
    // Login button click
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            navigateTo('login');
        });
    }
    
    // CTA buttons click
    const ctaButtons = document.querySelectorAll('.cta-btn');
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.textContent.toLowerCase();
            if (action.includes('semak')) {
                navigateTo('semak-bil');
            } else if (action.includes('bayar')) {
                navigateTo('bayar-bil');
            } else if (action.includes('aduan')) {
                navigateTo('hantar-aduan');
            }
        });
    });
    
    // Quick access items
    const accessItems = document.querySelectorAll('.access-item');
    accessItems.forEach(item => {
        item.addEventListener('click', function() {
            const action = this.textContent.toLowerCase();
            if (action.includes('sambungan')) {
                navigateTo('sambungan-baru');
            } else if (action.includes('pemotongan')) {
                navigateTo('pemotongan-akaun');
            } else if (action.includes('status')) {
                navigateTo('status-permohonan');
            } else if (action.includes('cetak')) {
                navigateTo('cetak-bil');
            } else if (action.includes('sejarah')) {
                navigateTo('sejarah-transaksi');
            } else if (action.includes('kemaskini')) {
                navigateTo('kemaskini-maklumat');
            }
        });
    });
    
    // Search input focus
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('focus', function() {
            this.placeholder = 'Cari bil, aduan, notis gangguan...';
        });
        
        searchInput.addEventListener('blur', function() {
            this.placeholder = '🔍 Cari bil, notis...';
        });
    }
    
    // FAQ items
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.addEventListener('click', function() {
            toggleFAQ(this);
        });
    });
    
    // Close chat when clicking outside
    document.addEventListener('click', function(e) {
        const chatWindow = document.getElementById('chatWindow');
        const chatToggle = document.querySelector('.chat-toggle');
        
        if (chatWindow && chatOpen && 
            !chatWindow.contains(e.target) && 
            !chatToggle.contains(e.target)) {
            toggleChat();
        }
    });
}

// ===== FORM HANDLING =====
function handleLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            if (username && password) {
                showNotification('Log masuk berjaya! Mengalihkan ke dashboard...', 'success');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 2000);
            } else {
                showNotification('Sila isi semua maklumat yang diperlukan', 'error');
            }
        });
    }
}

function handleBillSearch() {
    const billSearchForm = document.getElementById('billSearchForm');
    if (billSearchForm) {
        billSearchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const billResult = document.getElementById('billResult');
            if (billResult) {
                billResult.style.display = 'block';
                showNotification('Bil berjaya dijumpai!', 'success');
            }
        });
    }
}

// ===== UTILITY FUNCTIONS =====
function formatCurrency(amount) {
    return new Intl.NumberFormat('ms-MY', {
        style: 'currency',
        currency: 'MYR'
    }).format(amount);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('ms-MY', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(date);
}

// Initialize form handlers when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    handleLoginForm();
    handleBillSearch();
});

// Export functions for global access
window.toggleChat = toggleChat;
window.handleChatInput = handleChatInput;
window.sendMessage = sendMessage;
window.navigateTo = navigateTo;
window.toggleFAQ = toggleFAQ;
window.closeBanner = closeBanner;
window.showNotification = showNotification;
window.selectSuggestion = selectSuggestion;