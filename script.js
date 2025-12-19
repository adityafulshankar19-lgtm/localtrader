// ====== MOBILE MENU ======
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        mobileToggle.innerHTML = navLinks.style.display === 'flex' 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
}

// ====== WALLET SYSTEM ======
const walletBtn = document.getElementById('walletBtn');
const walletModal = document.getElementById('walletModal');
const closeWallet = document.getElementById('closeWallet');

let walletBalance = 1250;

if (walletBtn && walletModal && closeWallet) {
    walletBtn.addEventListener('click', () => {
        walletModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
    
    closeWallet.addEventListener('click', () => {
        walletModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    walletModal.addEventListener('click', (e) => {
        if (e.target === walletModal) {
            walletModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// ====== TASK FORM SUBMISSION ======
const taskForm = document.getElementById('taskForm');
if (taskForm) {
    taskForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('taskTitle').value;
        const price = parseInt(document.getElementById('taskPrice').value);
        
        if (!title.trim() || isNaN(price) || price < 50 || price > 5000) {
            showNotification('Error', 'Please enter valid task details (Price: ₹50-5000)', 'error');
            return;
        }
        
        // Show loading
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Posting...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Update wallet
            if (walletBalance >= price) {
                walletBalance -= price;
                updateWalletDisplay();
                showNotification('Task Posted!', `₹${price} held from wallet`, 'success');
            } else {
                showNotification('Insufficient Balance', `Add ₹${price - walletBalance} to wallet`, 'error');
                return;
            }
            
            // Reset form
            this.reset();
        }, 1000);
    });
}

// ====== TAKE TASK BUTTONS ======
document.querySelectorAll('.take-task-btn:not(.taken)').forEach(button => {
    button.addEventListener('click', function() {
        if (this.classList.contains('taken')) return;
        
        const taskCard = this.closest('.task-card');
        const taskTitle = taskCard.querySelector('h3').textContent;
        const taskPrice = parseInt(taskCard.querySelector('.task-price').textContent.replace('₹', ''));
        
        if (confirm(`Accept this task for ₹${taskPrice}?\n\n"${taskTitle}"`)) {
            this.classList.add('taken');
            this.innerHTML = '<i class="fas fa-check"></i> Taken';
            this.disabled = true;
            
            // Update wallet after completion
            setTimeout(() => {
                walletBalance += taskPrice;
                updateWalletDisplay();
                showNotification('Task Completed!', `₹${taskPrice} added to wallet`, 'success');
            }, 3000);
            
            showNotification('Task Accepted', 'Contact the requester', 'success');
        }
    });
});

// ====== CATEGORY CARDS ======
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', function() {
        const category = this.dataset.category;
        
        document.querySelectorAll('.category-card').forEach(c => {
            c.style.border = '2px solid transparent';
        });
        this.style.border = `2px solid var(--primary)`;
        
        showNotification('Category Selected', `Showing ${category} tasks`, 'success');
    });
});

// ====== SMOOTH SCROLLING ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
                if (mobileToggle) {
                    mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
            }
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ====== HELPER FUNCTIONS ======
function showNotification(title, message, type) {
    const notification = document.getElementById('notification');
    if (!notification) return;
    
    notification.querySelector('#notificationTitle').textContent = title;
    notification.querySelector('#notificationMessage').textContent = message;
    
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function updateWalletDisplay() {
    const walletAmount = document.querySelector('.wallet-amount');
    const balanceAmount = document.querySelector('.balance-amount');
    
    if (walletAmount) walletAmount.textContent = `₹${walletBalance}`;
    if (balanceAmount) balanceAmount.textContent = `₹${walletBalance}`;
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('UniConnect Hub loaded successfully');
});