// Login System JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const cfg = window.CONFIG;
    
    // Elements
    const loginForm = document.querySelector(cfg.selectors.loginForm);
    const registerForm = document.querySelector(cfg.selectors.registerForm);
    const forgotPasswordForm = document.querySelector(cfg.selectors.forgotPasswordForm);
    const showRegisterBtn = document.querySelector(cfg.selectors.showRegisterBtn);
    const forgotPasswordLink = document.querySelector(cfg.selectors.forgotPasswordLink);
    const registerModal = document.querySelector(cfg.selectors.registerModal);
    const forgotPasswordModal = document.querySelector(cfg.selectors.forgotPasswordModal);
    const closeRegisterModal = document.querySelector(cfg.selectors.closeRegisterModal);
    const closeForgotModal = document.querySelector(cfg.selectors.closeForgotModal);
    const cancelRegister = document.querySelector(cfg.selectors.cancelRegister);
    const cancelForgot = document.querySelector(cfg.selectors.cancelForgot);

    // Check if user is already logged in
    checkLoginStatus();

    // Login form handling
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Register form handling
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Forgot password form handling
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', handleForgotPassword);
    }

    // Modal controls
    if (showRegisterBtn) {
        showRegisterBtn.addEventListener('click', () => showModal(registerModal));
    }

    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', (e) => {
            e.preventDefault();
            showModal(forgotPasswordModal);
        });
    }

    if (closeRegisterModal) {
        closeRegisterModal.addEventListener('click', () => hideModal(registerModal));
    }

    if (closeForgotModal) {
        closeForgotModal.addEventListener('click', () => hideModal(forgotPasswordModal));
    }

    if (cancelRegister) {
        cancelRegister.addEventListener('click', () => hideModal(registerModal));
    }

    if (cancelForgot) {
        cancelForgot.addEventListener('click', () => hideModal(forgotPasswordModal));
    }

    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === registerModal) {
            hideModal(registerModal);
        }
        if (e.target === forgotPasswordModal) {
            hideModal(forgotPasswordModal);
        }
    });

    // Functions
    function checkLoginStatus() {
        if (window.authService && window.authService.isLoggedIn()) {
            const user = window.authService.getCurrentUser();
            if (user) {
                redirectToUserInterface(user.role);
            }
        }
    }

    async function handleLogin(e) {
        e.preventDefault();
        
        const formData = new FormData(loginForm);
        const email = formData.get('email');
        const password = formData.get('password');
        const rememberMe = formData.get('rememberMe');

        // Show loading state
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = cfg.messages.connection;
        submitBtn.disabled = true;

        try {
            // Utiliser le service d'authentification
            const response = await window.authService.login(email, password);
            
            if (response.success) {
                if (rememberMe) {
                    localStorage.setItem(cfg.localStorageKeys.rememberMe, 'true');
                }

                showNotification(response.message || cfg.messages.loginSuccess, 'success');
                
                // Redirect based on user type
                setTimeout(() => {
                    redirectToUserInterface(response.user.role);
                }, cfg.timing.loginDelay);
            } else {
                showNotification(response.message || cfg.messages.loginError, 'error');
            }
        } catch (error) {
            showNotification(cfg.messages.loginErrorGeneric, 'error');
        } finally {
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }

    async function handleRegister(e) {
        e.preventDefault();
        
        const formData = new FormData(registerForm);
        const userData = {
            email: formData.get('email'),
            password: formData.get('password'),
            name: formData.get('name'),
            role: formData.get('userType') || 'user' // Par défaut 'user' si non spécifié
        };

        // Show loading state
        const submitBtn = registerForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = cfg.messages.loading;
        submitBtn.disabled = true;

        try {
            const response = await window.authService.register(userData);
            
            if (response.success) {
                showNotification(response.message || cfg.messages.accountCreated, 'success');
                hideModal(registerModal);
                registerForm.reset();
            } else {
                showNotification(response.message || cfg.messages.allFieldsRequired, 'error');
            }
        } catch (error) {
            showNotification(cfg.messages.loginErrorGeneric, 'error');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }

    async function handleForgotPassword(e) {
        e.preventDefault();
        
        const formData = new FormData(forgotPasswordForm);
        const email = formData.get('email');

        // Show loading state
        const submitBtn = forgotPasswordForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = cfg.messages.loading;
        submitBtn.disabled = true;

        try {
            // Pour l'instant, simuler l'envoi d'email
            await new Promise(resolve => setTimeout(resolve, 1000));
            showNotification('Email de réinitialisation envoyé (fonctionnalité en développement)', 'success');
            hideModal(forgotPasswordModal);
            forgotPasswordForm.reset();
        } catch (error) {
            showNotification(cfg.messages.loginErrorGeneric, 'error');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }

    function redirectToUserInterface(userType) {
        switch (userType) {
            case 'admin':
                window.location.href = 'dashboard.html';
                break;
            case 'user':
                window.location.href = 'index.html';
                break;
            default:
                showNotification('Type d\'utilisateur non reconnu', 'error');
        }
    }

    function showModal(modal) {
        if (modal) {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }

    function hideModal(modal) {
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    // Fonction simple pour afficher les notifications
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Styles de base pour les notifications
        const bgColor = type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1';
        const textColor = type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460';
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            max-width: 300px;
            background: ${bgColor};
            color: ${textColor};
            transform: translateX(100%);
            transition: transform 0.3s ease;
            font-family: 'Inter', sans-serif;
            font-size: 14px;
        `;
        
        document.body.appendChild(notification);
        
        // Animation d'entrée
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Animation de sortie
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
});

// Add CSS for enhanced login page
const loginStyles = document.createElement('style');
loginStyles.textContent = `
    .login-container {
        max-width: ${window.CONFIG.styles.login.containerMaxWidth};
        margin: 0 auto;
        background: white;
        padding: ${window.CONFIG.styles.login.containerPadding};
        border-radius: ${window.CONFIG.styles.login.containerBorderRadius};
        box-shadow: ${window.CONFIG.styles.login.containerBoxShadow};
    }

    .login-header {
        text-align: center;
        margin-bottom: 30px;
    }

    .login-header h2 {
        color: ${window.CONFIG.styles.login.headerColor};
        margin-bottom: 10px;
        font-size: ${window.CONFIG.styles.login.headerFontSize};
    }

    .login-header p {
        color: ${window.CONFIG.styles.login.textColor};
        font-size: ${window.CONFIG.styles.login.textFontSize};
    }

    .login-form {
        display: flex;
        flex-direction: column;
        gap: ${window.CONFIG.styles.login.formGap};
    }

    .form-options {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.9rem;
    }

    .checkbox-label {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        color: ${window.CONFIG.styles.login.textColor};
    }

    .checkbox-label input[type="checkbox"] {
        width: ${window.CONFIG.styles.login.checkboxSize};
        height: ${window.CONFIG.styles.login.checkboxSize};
    }

    .forgot-password {
        color: ${window.CONFIG.styles.login.forgotPasswordColor};
        text-decoration: none;
        font-weight: 500;
    }

    .forgot-password:hover {
        text-decoration: underline;
    }

    .login-demo {
        margin-top: 30px;
        padding: 20px;
        background: ${window.CONFIG.styles.login.demoBg};
        border-radius: 8px;
        border-left: 4px solid ${window.CONFIG.styles.login.demoBorderColor};
    }

    .login-demo h4 {
        margin: 0 0 15px 0;
        color: ${window.CONFIG.styles.login.headerColor};
        font-size: ${window.CONFIG.styles.login.textFontSize};
    }

    .demo-accounts {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .demo-account {
        font-size: 0.9rem;
        color: ${window.CONFIG.styles.login.textColor};
    }

    .demo-account code {
        background: ${window.CONFIG.styles.login.demoBorderColor};
        color: white;
        padding: 2px 6px;
        border-radius: 4px;
        font-family: monospace;
        margin: 0 4px;
    }

    .login-divider {
        text-align: center;
        margin: 30px 0;
        position: relative;
    }

    .login-divider::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 0;
        right: 0;
        height: 1px;
        background: #ddd;
    }

    .login-divider span {
        background: white;
        padding: 0 15px;
        color: ${window.CONFIG.styles.login.textColor};
        font-size: 0.9rem;
    }

    .register-section {
        text-align: center;
    }

    .register-section p {
        margin-bottom: 15px;
        color: ${window.CONFIG.styles.login.textColor};
    }

    .modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: ${window.CONFIG.styles.login.modalBg};
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
    }

    .modal-content {
        background: ${window.CONFIG.styles.login.modalContentBg};
        padding: ${window.CONFIG.styles.login.modalContentPadding};
        border-radius: ${window.CONFIG.styles.login.modalContentBorderRadius};
        max-width: ${window.CONFIG.styles.login.modalContentMaxWidth};
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: ${window.CONFIG.styles.login.modalContentBoxShadow};
        position: relative;
    }

    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
        padding-bottom: 15px;
        border-bottom: 1px solid ${window.CONFIG.styles.login.modalHeaderBorderColor};
    }

    .modal-header h3 {
        margin: 0;
        color: ${window.CONFIG.styles.login.headerColor};
        font-size: ${window.CONFIG.styles.login.modalHeaderFontSize};
    }

    .modal-close {
        background: none;
        border: none;
        font-size: ${window.CONFIG.styles.login.modalCloseSize};
        cursor: pointer;
        color: ${window.CONFIG.styles.login.textColor};
        padding: 0;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .modal-close:hover {
        color: ${window.CONFIG.styles.login.modalCloseHoverColor};
    }

    .register-form, .forgot-password-form {
        display: flex;
        flex-direction: column;
        gap: ${window.CONFIG.styles.login.formGap};
    }

    .form-help {
        color: ${window.CONFIG.styles.login.textColor};
        font-size: 0.9rem;
        margin: 0;
    }

    .form-actions {
        display: flex;
        gap: ${window.CONFIG.styles.login.formActionsGap};
        justify-content: flex-end;
        margin-top: 20px;
    }

    @media (max-width: 768px) {
        .login-container {
            margin: ${window.CONFIG.styles.login.mobileMargin};
            padding: ${window.CONFIG.styles.login.mobilePadding};
        }

        .form-options {
            flex-direction: column;
            gap: 15px;
            align-items: flex-start;
        }

        .modal-content {
            margin: ${window.CONFIG.styles.login.mobileMargin};
            padding: ${window.CONFIG.styles.login.mobilePadding};
        }

        .form-actions {
            flex-direction: column;
        }
    }
`;
document.head.appendChild(loginStyles); 