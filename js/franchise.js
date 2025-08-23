// Franchise Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const cfg = window.CONFIG;
    
    const loginSection = document.querySelector(cfg.selectors.loginSection);
    const franchiseDashboard = document.querySelector(cfg.selectors.franchiseDashboard);
    const loginForm = document.querySelector(cfg.selectors.loginForm);
    const logoutBtn = document.querySelector(cfg.selectors.logoutBtn);
    const editProfileBtn = document.querySelector(cfg.selectors.editProfileBtn);
    const newOrderBtn = document.querySelector(cfg.selectors.newOrderBtn);
    const periodSelect = document.querySelector(cfg.selectors.periodSelect);

    // Check if user is already logged in
    const isLoggedIn = localStorage.getItem(cfg.localStorageKeys.franchiseLoggedIn);
    if (isLoggedIn === 'true') {
        showDashboard();
    }

    // Login form handling
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.querySelector(cfg.selectors.email).value;
            const password = document.querySelector(cfg.selectors.password).value;

            // Demo credentials
            if (email === cfg.demo.demoFranchise.email && password === cfg.demo.demoFranchise.password) {
                localStorage.setItem(cfg.localStorageKeys.franchiseLoggedIn, 'true');
                localStorage.setItem(cfg.localStorageKeys.franchiseEmail, email);
                showDashboard();
                showNotification(cfg.messages.franchiseLoginSuccess, 'success');
            } else {
                showNotification(cfg.messages.franchiseLoginError, 'error');
            }
        });
    }

    // Logout handling
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem(cfg.localStorageKeys.franchiseLoggedIn);
            localStorage.removeItem(cfg.localStorageKeys.franchiseEmail);
            hideDashboard();
            showNotification(cfg.messages.logoutSuccess, 'info');
        });
    }

    // Edit profile button
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', function() {
            showNotification('Fonctionnalité en cours de développement', 'info');
        });
    }

    // New order button
    if (newOrderBtn) {
        newOrderBtn.addEventListener('click', function() {
            showNewOrderModal();
        });
    }

    // Period select handling
    if (periodSelect) {
        periodSelect.addEventListener('change', function() {
            updateSalesData(this.value);
        });
    }

    function showDashboard() {
        if (loginSection) loginSection.style.display = 'none';
        if (franchiseDashboard) franchiseDashboard.style.display = 'block';
        updateSalesData('current');
    }

    function hideDashboard() {
        if (loginSection) loginSection.style.display = 'block';
        if (franchiseDashboard) franchiseDashboard.style.display = 'none';
    }

    function showNewOrderModal() {
        const modal = createModal('Nouvelle Commande d\'Approvisionnement', `
            <form id="${cfg.selectors.newOrderForm.substring(1)}">
                <div class="form-group">
                    <label for="${cfg.selectors.supplier.substring(1)}" class="form-label">Fournisseur</label>
                    <select id="${cfg.selectors.supplier.substring(1)}" name="supplier" class="form-select" required>
                        <option value="">Sélectionner un fournisseur</option>
                        ${cfg.suppliers.map(supplier => `<option value="${supplier}">${supplier}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label for="${cfg.selectors.products.substring(1)}" class="form-label">Produits</label>
                    <textarea id="${cfg.selectors.products.substring(1)}" name="products" class="form-input" rows="3" placeholder="Décrivez les produits commandés..." required></textarea>
                </div>
                <div class="form-group">
                    <label for="${cfg.selectors.amount.substring(1)}" class="form-label">Montant estimé (€)</label>
                    <input type="number" id="${cfg.selectors.amount.substring(1)}" name="amount" class="form-input" min="0" step="0.01" required>
                </div>
                <div class="form-group">
                    <label for="${cfg.selectors.deliveryDate.substring(1)}" class="form-label">Date de livraison souhaitée</label>
                    <input type="date" id="${cfg.selectors.deliveryDate.substring(1)}" name="deliveryDate" class="form-input" required>
                </div>
                <div class="form-group">
                    <label for="${cfg.selectors.notes.substring(1)}" class="form-label">Notes</label>
                    <textarea id="${cfg.selectors.notes.substring(1)}" name="notes" class="form-input" rows="2" placeholder="Informations supplémentaires..."></textarea>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="closeModal()">Annuler</button>
                    <button type="submit" class="btn btn-primary">Créer la commande</button>
                </div>
            </form>
        `);

        // Set minimum date for delivery
        const deliveryDateInput = modal.querySelector(`#${cfg.selectors.deliveryDate.substring(1)}`);
        if (deliveryDateInput) {
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            deliveryDateInput.min = tomorrow.toISOString().split('T')[0];
        }

        // Handle form submission
        const orderForm = modal.querySelector(`#${cfg.selectors.newOrderForm.substring(1)}`);
        if (orderForm) {
            orderForm.addEventListener('submit', function(e) {
                e.preventDefault();
                showNotification(cfg.messages.orderCreated, 'success');
                closeModal();
            });
        }
    }

    function updateSalesData(period) {
        // Use data from config
        const data = cfg.salesData[period] || cfg.salesData.current;
        
        // Update UI with data
        updateSalesChart(data);
        updateSalesTable(data);
    }

    function updateSalesChart(data) {
        // Implementation for chart update using data from config
        console.log('Updating sales chart with data:', data);
    }

    function updateSalesTable(data) {
        // Implementation for table update using data from config
        console.log('Updating sales table with data:', data);
    }

    function createModal(title, content) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: ${cfg.styles.login.modalBg};
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
        `;
        
        modal.innerHTML = `
            <div class="modal-content" style="
                background: ${cfg.styles.login.modalContentBg};
                padding: ${cfg.styles.login.modalContentPadding};
                border-radius: ${cfg.styles.login.modalContentBorderRadius};
                max-width: ${cfg.styles.login.modalContentMaxWidth};
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
                box-shadow: ${cfg.styles.login.modalContentBoxShadow};
                position: relative;
            ">
                <div class="modal-header" style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                    padding-bottom: 15px;
                    border-bottom: 1px solid ${cfg.styles.login.modalHeaderBorderColor};
                ">
                    <h3 style="
                        margin: 0;
                        color: ${cfg.styles.login.headerColor};
                        font-size: ${cfg.styles.login.modalHeaderFontSize};
                    ">${title}</h3>
                    <button class="modal-close" onclick="closeModal()" style="
                        background: none;
                        border: none;
                        font-size: ${cfg.styles.login.modalCloseSize};
                        cursor: pointer;
                        color: ${cfg.styles.login.textColor};
                        padding: 0;
                        width: 30px;
                        height: 30px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    ">&times;</button>
                </div>
                ${content}
            </div>
        `;
        
        document.body.appendChild(modal);
        return modal;
    }

    function closeModal() {
        const modal = document.querySelector('.modal');
        if (modal) {
            document.body.removeChild(modal);
        }
    }

    // Make closeModal globally available
    window.closeModal = closeModal;
}); 