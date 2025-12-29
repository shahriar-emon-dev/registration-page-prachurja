document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const registrationForm = document.getElementById('registrationForm');
    const sendOtpBtn = document.getElementById('sendOtpBtn');
    const otpModal = document.getElementById('otpModal');
    const closeModal = document.getElementById('closeModal');
    const verifyOtpBtn = document.getElementById('verifyOtpBtn');
    const resendOtpBtn = document.getElementById('resendOtp');
    const userMobile = document.getElementById('userMobile');
    const otpTimer = document.getElementById('otpTimer');
    const contactToggleMobile = document.getElementById('mobile');
    const contactToggleEmail = document.getElementById('email');
    const contactInput = document.getElementById('contactInput');
    const contactLabel = document.getElementById('contactLabel');
    const contactIcon = document.querySelector('.contact-icon');
    const passwordInput = document.getElementById('password');
    const togglePassBtn = document.querySelector('.toggle-pass');
    const strengthBars = document.querySelectorAll('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    const otpDigits = document.querySelectorAll('.otp-digit');
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');
    const playBtn = document.querySelector('.play-btn');
    const navLinks = document.querySelectorAll('.nav-menu a, .mobile-nav-menu a');
    const searchForms = document.querySelectorAll('.search-form, .mobile-search-form');
    
    // Initialize
    initApp();
    
    function initApp() {
        updateContactField();
        checkPasswordStrength();
        setupEventListeners();
        setupMenuInteractions();
    }
    
    function setupEventListeners() {
        // Contact type toggle
        contactToggleMobile.addEventListener('change', updateContactField);
        contactToggleEmail.addEventListener('change', updateContactField);
        
        // Password strength meter
        passwordInput.addEventListener('input', checkPasswordStrength);
        
        // Toggle password visibility
        togglePassBtn.addEventListener('click', togglePasswordVisibility);
        
        // Form submission
        registrationForm.addEventListener('submit', handleFormSubmit);
        
        // Video play button
        playBtn.addEventListener('click', handleVideoPlay);
        
        // OTP Modal
        closeModal.addEventListener('click', closeOtpModal);
        otpModal.addEventListener('click', handleModalOutsideClick);
        verifyOtpBtn.addEventListener('click', verifyOtp);
        resendOtpBtn.addEventListener('click', resendOtp);
        
        // OTP digit navigation
        setupOtpDigitNavigation();
        
        // Search forms
        searchForms.forEach(form => {
            form.addEventListener('submit', handleSearch);
        });
        
        // Window resize
        window.addEventListener('resize', handleResize);
    }
    
    function setupMenuInteractions() {
        // Mobile menu toggle
        if (hamburger) {
            hamburger.addEventListener('click', toggleMobileMenu);
        }
        
        // Menu link interactions
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // Mark as active
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // Close mobile menu if open
                if (window.innerWidth <= 992 && mobileNav.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    mobileNav.classList.remove('active');
                }
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (hamburger && mobileNav) {
                if (!hamburger.contains(e.target) && !mobileNav.contains(e.target) && 
                    mobileNav.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    mobileNav.classList.remove('active');
                }
            }
        });
    }
    
    // Contact field functions
    function updateContactField() {
        if (contactToggleMobile.checked) {
            contactInput.type = 'text';
            contactInput.placeholder = '০১৭XXXXXXXX';
            contactLabel.textContent = 'মোবাইল নম্বর';
            if (contactIcon) contactIcon.className = 'fas fa-phone contact-icon';
        } else {
            contactInput.type = 'email';
            contactInput.placeholder = 'you@example.com';
            contactLabel.textContent = 'ইমেইল ঠিকানা';
            if (contactIcon) contactIcon.className = 'fas fa-envelope contact-icon';
        }
    }
    
    // Password functions
    function checkPasswordStrength() {
        const password = passwordInput.value;
        let strength = 0;
        
        // Length check
        if (password.length >= 6) strength += 1;
        if (password.length >= 8) strength += 1;
        
        // Complexity checks
        if (/[A-Z]/.test(password)) strength += 1;
        if (/[0-9]/.test(password)) strength += 1;
        if (/[^A-Za-z0-9]/.test(password)) strength += 1;
        
        // Update strength bars
        strengthBars.forEach((bar, index) => {
            if (index < strength) {
                bar.style.backgroundColor = getStrengthColor(strength);
            } else {
                bar.style.backgroundColor = '#e0e0e0';
            }
        });
        
        // Update strength text
        let strengthLabel = '';
        let color = '';
        
        if (strength <= 2) {
            strengthLabel = 'দুর্বল';
            color = '#dc3545';
        } else if (strength === 3) {
            strengthLabel = 'মাঝারি';
            color = '#ffc107';
        } else {
            strengthLabel = 'শক্তিশালী';
            color = '#28a745';
        }
        
        if (strengthText) {
            strengthText.textContent = strengthLabel;
            strengthText.style.color = color;
        }
    }
    
    function getStrengthColor(strength) {
        if (strength <= 2) return '#dc3545';
        if (strength === 3) return '#ffc107';
        return '#28a745';
    }
    
    function togglePasswordVisibility() {
        const isPassword = passwordInput.type === 'password';
        const icon = this.querySelector('i');
        const text = this.querySelector('.toggle-text');
        
        if (isPassword) {
            passwordInput.type = 'text';
            icon.className = 'fas fa-eye-slash';
            text.textContent = 'লুকান';
        } else {
            passwordInput.type = 'password';
            icon.className = 'fas fa-eye';
            text.textContent = 'দেখুন';
        }
    }
    
    // Form submission
    function handleFormSubmit(e) {
        e.preventDefault();
        
        // Basic validation
        const fullName = document.getElementById('fullName').value;
        const contact = contactInput.value;
        const password = passwordInput.value;
        const terms = document.getElementById('terms').checked;
        
        if (!fullName || !contact || !password || !terms) {
            showAlert('দয়া করে সকল তথ্য পূরণ করুন', 'error');
            return;
        }
        
        // Validate contact based on type
        if (contactToggleMobile.checked) {
            const mobileRegex = /^01[3-9]\d{8}$/;
            if (!mobileRegex.test(contact.replace(/[^\d]/g, ''))) {
                showAlert('সঠিক মোবাইল নম্বর দিন (০১৭XXXXXXXX ফরম্যাট)', 'error');
                return;
            }
            if (userMobile) userMobile.textContent = contact;
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(contact)) {
                showAlert('সঠিক ইমেইল ঠিকানা দিন', 'error');
                return;
            }
            if (userMobile) userMobile.textContent = contact;
        }
        
        // Show OTP modal
        showOtpModal();
        
        // Simulate sending OTP
        simulateOtpSend();
    }
    
    // Video play
    function handleVideoPlay() {
        showAlert('ভিডিও প্লে করা হবে - ডেমো ভার্সনে শুধুমাত্র বাটন দেখানো হচ্ছে', 'info');
    }
    
    // Search function
    function handleSearch(e) {
        e.preventDefault();
        const searchInput = e.target.querySelector('input[type="text"]');
        if (searchInput && searchInput.value.trim()) {
            showAlert(`"${searchInput.value}" এর জন্য সার্চ করা হচ্ছে...`, 'info');
            searchInput.value = '';
        } else {
            showAlert('দয়া করে কিছু লিখুন', 'warning');
        }
    }
    
    // Mobile menu
    function toggleMobileMenu() {
        this.classList.toggle('active');
        mobileNav.classList.toggle('active');
    }
    
    // OTP Modal functions
    function showOtpModal() {
        if (otpModal) {
            otpModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            
            // Close mobile menu if open
            if (hamburger && hamburger.classList.contains('active')) {
                hamburger.classList.remove('active');
                mobileNav.classList.remove('active');
            }
            
            // Start OTP timer
            startOtpTimer();
            
            // Focus first OTP digit
            setTimeout(() => {
                if (otpDigits.length > 0) otpDigits[0].focus();
            }, 100);
        }
    }
    
    function closeOtpModal() {
        if (otpModal) {
            otpModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            clearInterval(window.otpTimerInterval);
        }
    }
    
    function handleModalOutsideClick(e) {
        if (e.target === otpModal) {
            closeOtpModal();
        }
    }
    
    function setupOtpDigitNavigation() {
        otpDigits.forEach((digit, index) => {
            digit.addEventListener('input', function() {
                if (this.value.length === 1 && index < otpDigits.length - 1) {
                    otpDigits[index + 1].focus();
                }
                
                // Auto-verify if all digits filled
                if (index === otpDigits.length - 1 && this.value.length === 1) {
                    const allFilled = Array.from(otpDigits).every(d => d.value.length === 1);
                    if (allFilled && verifyOtpBtn) {
                        setTimeout(() => verifyOtpBtn.focus(), 10);
                    }
                }
            });
            
            digit.addEventListener('keydown', function(e) {
                if (e.key === 'Backspace' && this.value.length === 0 && index > 0) {
                    otpDigits[index - 1].focus();
                }
            });
        });
    }
    
    function verifyOtp() {
        const otp = Array.from(otpDigits).map(d => d.value).join('');
        
        if (otp.length !== 6) {
            showAlert('দয়া করে ৬ ডিজিটের ওটিপি প্রবেশ করুন', 'error', otpModal);
            shakeOtpInputs();
            return;
        }
        
        // Simulate verification
        if (verifyOtpBtn) {
            verifyOtpBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> যাচাই করা হচ্ছে...';
            verifyOtpBtn.disabled = true;
        }
        
        setTimeout(() => {
            // Simulate success
            showAlert('অভিনন্দন! আপনার অ্যাকাউন্ট তৈরি হয়েছে', 'success', otpModal);
            
            setTimeout(() => {
                closeOtpModal();
                
                // Reset form
                if (registrationForm) {
                    registrationForm.reset();
                    checkPasswordStrength();
                }
                
                // Reset verify button
                if (verifyOtpBtn) {
                    verifyOtpBtn.innerHTML = '<i class="fas fa-check-circle"></i> যাচাই করুন';
                    verifyOtpBtn.disabled = false;
                }
                
                // Show success message
                showAlert('আপনার Prachurja অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে!', 'success');
            }, 2000);
        }, 1500);
    }
    
    function resendOtp() {
        if (resendOtpBtn && resendOtpBtn.disabled) return;
        
        // Disable for 30 seconds
        if (resendOtpBtn) {
            resendOtpBtn.disabled = true;
            let countdown = 30;
            
            const countdownInterval = setInterval(() => {
                resendOtpBtn.innerHTML = `<i class="fas fa-redo"></i> পুনরায় পাঠান (${countdown})`;
                countdown--;
                
                if (countdown < 0) {
                    clearInterval(countdownInterval);
                    resendOtpBtn.innerHTML = '<i class="fas fa-redo"></i> পুনরায় ওটিপি পাঠান';
                    resendOtpBtn.disabled = false;
                }
            }, 1000);
        }
        
        // Simulate sending OTP
        simulateOtpSend();
        showAlert('নতুন ওটিপি পাঠানো হয়েছে', 'info', otpModal);
        
        // Reset timer
        clearInterval(window.otpTimerInterval);
        startOtpTimer();
        
        // Clear OTP inputs
        otpDigits.forEach(digit => digit.value = '');
        if (otpDigits.length > 0) otpDigits[0].focus();
    }
    
    function startOtpTimer() {
        let timeLeft = 120; // 2 minutes in seconds
        
        updateOtpTimer(timeLeft);
        
        window.otpTimerInterval = setInterval(() => {
            timeLeft--;
            updateOtpTimer(timeLeft);
            
            if (timeLeft <= 0) {
                clearInterval(window.otpTimerInterval);
                if (otpTimer) {
                    otpTimer.innerHTML = '<i class="fas fa-exclamation-circle"></i> ওটিপির মেয়াদ শেষ হয়েছে';
                    otpTimer.style.color = '#dc3545';
                }
            }
        }, 1000);
    }
    
    function updateOtpTimer(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        if (otpTimer) {
            otpTimer.innerHTML = `<i class="fas fa-clock"></i> ${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')} মিনিটের মধ্যে ওটিপি প্রবেশ করুন`;
            
            if (seconds < 30) {
                otpTimer.style.color = '#dc3545';
            }
        }
    }
    
    function simulateOtpSend() {
        // Generate random OTP for demo
        const demoOtp = Math.floor(100000 + Math.random() * 900000);
        console.log(`Demo OTP: ${demoOtp} (for testing purposes)`);
        
        // In a real app, this would be sent to the user's phone/email
    }
    
    // Utility functions
    function showAlert(message, type, parent = document.body) {
        // Remove existing alerts
        const existingAlert = parent.querySelector('.custom-alert');
        if (existingAlert) existingAlert.remove();
        
        // Create alert element
        const alert = document.createElement('div');
        alert.className = `custom-alert alert-${type}`;
        alert.innerHTML = `
            <div class="alert-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
                <button class="alert-close">&times;</button>
            </div>
        `;
        
        // Add styles
        alert.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1'};
            color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460'};
            border: 1px solid ${type === 'success' ? '#c3e6cb' : type === 'error' ? '#f5c6cb' : '#bee5eb'};
            border-radius: 8px;
            padding: 15px 20px;
            max-width: 400px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            animation: slideIn 0.3s ease;
            font-family: 'Hind Siliguri', sans-serif;
        `;
        
        const alertContent = alert.querySelector('.alert-content');
        alertContent.style.cssText = `
            display: flex;
            align-items: center;
            gap: 12px;
        `;
        
        const closeBtn = alert.querySelector('.alert-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            font-size: 22px;
            cursor: pointer;
            margin-left: auto;
            color: inherit;
            line-height: 1;
        `;
        
        // Add to parent
        parent.appendChild(alert);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (alert.parentNode) {
                alert.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => alert.remove(), 300);
            }
        }, 5000);
        
        // Close button
        closeBtn.addEventListener('click', () => {
            alert.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => alert.remove(), 300);
        });
        
        // Add keyframes for animation
        if (!document.querySelector('#alert-styles')) {
            const styleSheet = document.createElement('style');
            styleSheet.id = 'alert-styles';
            styleSheet.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(styleSheet);
        }
    }
    
    function shakeOtpInputs() {
        otpDigits.forEach(digit => {
            digit.style.animation = 'shake 0.5s';
        });
        
        setTimeout(() => {
            otpDigits.forEach(digit => {
                digit.style.animation = '';
            });
        }, 500);
        
        // Add shake animation if not exists
        if (!document.querySelector('#shake-animation')) {
            const styleSheet = document.createElement('style');
            styleSheet.id = 'shake-animation';
            styleSheet.textContent = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                    20%, 40%, 60%, 80% { transform: translateX(5px); }
                }
            `;
            document.head.appendChild(styleSheet);
        }
    }
    
    function handleResize() {
        // Close mobile menu on larger screens
        if (window.innerWidth > 992) {
            if (hamburger && hamburger.classList.contains('active')) {
                hamburger.classList.remove('active');
                mobileNav.classList.remove('active');
            }
        }
    }
});