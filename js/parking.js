// Gestion des parkings pour DRIV'N COOK
class ParkingManager {
    constructor() {
        this.currentParking = null;
        this.availableParkings = [];
        this.selectedParking = null;
        this.selectedSpot = null;
        this.isParkingInProgress = false; // Empêcher les clics multiples
        this.init();
    }

    async init() {
        // Vérifier l'authentification
        if (!this.checkAuth()) {
            return;
        }

        // Charger les données initiales
        await this.loadCurrentParking();
        await this.loadAvailableParkings();
        
        // Ajouter les event listeners
        this.addEventListeners();
    }

    checkAuth() {
        const token = localStorage.getItem('authToken');
        if (!token) {
            window.location.href = 'login.html';
            return false;
        }
        return true;
    }

    addEventListeners() {
        // Gestion de la déconnexion
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                localStorage.removeItem('authToken');
                localStorage.removeItem('userEmail');
                window.location.href = 'login.html';
            });
        }

        // Gestion du menu mobile
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
        }
    }

    async loadCurrentParking() {
        try {
            const token = localStorage.getItem('authToken');
            console.log('🔍 Chargement du parking actuel...'); // Debug
            
            // Utiliser le nouvel endpoint de votre frère !
            const response = await fetch(`${CONFIG.api.baseUrl}/trucks/my-spot`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            console.log('Status de la réponse:', response.status); // Debug

            if (response.ok) {
                const { parkingName, spotNumber } = await response.json();
                console.log('✅ Parking actuel trouvé:', parkingName, 'Place:', spotNumber); // Debug
                
                // Récupérer les détails complets du parking
                await this.loadParkingDetailsByName(parkingName, spotNumber);
            } else if (response.status === 404) {
                console.log('ℹ️ Aucun parking actuel trouvé (404)'); // Debug
                this.displayNoCurrentParking();
            } else {
                console.log('❌ Erreur response:', response.status); // Debug
                this.displayNoCurrentParking();
            }
        } catch (error) {
            console.error('❌ Erreur lors du chargement du parking actuel:', error);
            this.displayNoCurrentParking();
        }
    }

    async loadParkingDetailsByName(parkingName, spotNumber) {
        try {
            const token = localStorage.getItem('authToken');
            console.log('🔍 Recherche des détails du parking:', parkingName); // Debug
            
            // Récupérer tous les parkings pour trouver celui qui correspond
            const parkingsResponse = await fetch(`${CONFIG.api.baseUrl}/trucks/parkings`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (parkingsResponse.ok) {
                const parkings = await parkingsResponse.json();
                const parking = parkings.find(p => p.name === parkingName);
                
                if (parking) {
                    console.log('✅ Parking trouvé:', parking.name); // Debug
                    
                    // Créer l'objet parking actuel avec les infos de la place
                    this.currentParking = {
                        ...parking,
                        spot: {
                            _id: 'current',
                            number: spotNumber,
                            isFree: false
                        }
                    };
                    
                    this.displayCurrentParking();
                } else {
                    console.log('❌ Parking non trouvé dans la liste'); // Debug
                    this.displayNoCurrentParking();
                }
            } else {
                console.log('❌ Erreur lors de la récupération des parkings'); // Debug
                this.displayNoCurrentParking();
            }
        } catch (error) {
            console.error('❌ Erreur lors du chargement des détails du parking:', error);
            this.displayNoCurrentParking();
        }
    }

    displayCurrentParking() {
        const container = document.getElementById('currentParkingInfo');
        if (!container) return;

        if (this.currentParking) {
            container.innerHTML = `
                <div class="current-parking-info">
                    <div class="parking-card">
                        <h3>${this.currentParking.name}</h3>
                        <div class="parking-details">
                            <div class="parking-detail">
                                <span class="label">Code:</span>
                                <span class="value">${this.currentParking.code}</span>
                            </div>
                            <div class="parking-detail">
                                <span class="label">Adresse:</span>
                                <span class="value">${this.currentParking.address}</span>
                            </div>
                                                         <div class="parking-detail">
                                 <span class="label">Place actuelle:</span>
                                 <span class="value">Place ${this.currentParking.spot.number}</span>
                             </div>
                            <div class="parking-detail">
                                <span class="label">Capacité totale:</span>
                                <span class="value">${this.currentParking.capacity} places</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            this.displayNoCurrentParking();
        }
    }

    displayNoCurrentParking() {
        const container = document.getElementById('currentParkingInfo');
        if (!container) return;

        container.innerHTML = `
            <div class="no-parking">
                <p>Vous n'êtes actuellement garé dans aucun parking.</p>
                <p>Choisissez un parking ci-dessous pour vous garer.</p>
                <p><strong>Note :</strong> Assurez-vous d'avoir d'abord acheté un camion via le dashboard.</p>
            </div>
        `;
    }

    async loadAvailableParkings() {
        try {
            const token = localStorage.getItem('authToken');
            const response = await fetch(`${CONFIG.api.baseUrl}/trucks/parkings`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                this.availableParkings = await response.json();
                await this.loadParkingDetails();
                this.displayAvailableParkings();
            } else {
                this.showNotification('Erreur lors du chargement des parkings', 'error');
            }
        } catch (error) {
            console.error('Erreur lors du chargement des parkings:', error);
            this.showNotification('Erreur de connexion', 'error');
        }
    }

    async loadParkingDetails() {
        // Charger les détails de chaque parking avec le nombre de places disponibles
        for (let parking of this.availableParkings) {
            try {
                const token = localStorage.getItem('authToken');
                const response = await fetch(`${CONFIG.api.baseUrl}/trucks/parkings/${parking._id}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                if (response.ok) {
                    const parkingDetails = await response.json();
                    // Le backend retourne toutes les places libres dans freeSpots
                    parking.freeSpots = parkingDetails.freeSpots || [];
                    // Utiliser la capacité du parking (100) au lieu du nombre de places libres
                    parking.totalSpots = parkingDetails.capacity || 100;
                    parking.occupiedSpots = parking.totalSpots - parking.freeSpots.length;
                }
            } catch (error) {
                console.error(`Erreur lors du chargement des détails du parking ${parking.name}:`, error);
                parking.freeSpots = [];
                parking.totalSpots = 100; // Capacité par défaut
                parking.occupiedSpots = 0;
            }
        }
    }

    displayAvailableParkings() {
        const container = document.getElementById('parkingSelection');
        if (!container) return;

        if (this.availableParkings.length === 0) {
            container.innerHTML = '<p class="no-parking">Aucun parking disponible pour le moment.</p>';
            return;
        }

        const parkingHTML = this.availableParkings.map(parking => {
            const hasFreeSpots = parking.freeSpots && parking.freeSpots.length > 0;
            const isCurrentParking = this.currentParking && this.currentParking._id === parking._id;
            
            return `
                <div class="parking-option ${isCurrentParking ? 'selected' : ''}" data-parking-id="${parking._id}">
                    <h4>${parking.name}</h4>
                    <div class="address">${parking.address}</div>
                    <div class="spots-info">
                        <span class="spots-count">${parking.totalSpots || 100} places total</span>
                        <span class="spots-occupied">${parking.occupiedSpots || 0} occupées</span>
                        <span class="${hasFreeSpots ? 'spots-available' : 'spots-full'}">
                            ${hasFreeSpots ? `${parking.freeSpots.length} places libres` : 'Complet'}
                        </span>
                    </div>
                    ${hasFreeSpots && !isCurrentParking ? `
                        <button class="park-button" onclick="parkingManager.showSpotSelection('${parking._id}')">
                            Choisir ce parking
                        </button>
                    ` : ''}
                    ${isCurrentParking ? `
                        <button class="park-button" disabled>
                            Parking actuel
                        </button>
                    ` : ''}
                </div>
            `;
        }).join('');

        container.innerHTML = parkingHTML;
    }

    showSpotSelection(parkingId) {
        this.selectedParking = this.availableParkings.find(p => p._id === parkingId);
        if (!this.selectedParking) {
            this.showNotification('Parking non trouvé', 'error');
            return;
        }

        // Vérifier s'il y a des places libres
        if (!this.selectedParking.freeSpots || this.selectedParking.freeSpots.length === 0) {
            this.showNotification('Ce parking est complet', 'error');
            return;
        }

        // Créer la modal de sélection des places
        this.createSpotSelectionModal();
    }

    createSpotSelectionModal() {
        // Supprimer l'ancienne modal si elle existe
        const existingModal = document.getElementById('spotSelectionModal');
        if (existingModal) {
            existingModal.remove();
        }

        const modal = document.createElement('div');
        modal.id = 'spotSelectionModal';
        modal.className = 'spot-selection-modal';
        
        const spotsHTML = this.selectedParking.freeSpots.map(spot => `
            <div class="spot-option" onclick="parkingManager.selectSpot('${spot._id}', ${spot.number})">
                <span class="spot-number">Place ${spot.number}</span>
                <span class="spot-status">Libre</span>
            </div>
        `).join('');

        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Choisir une place dans ${this.selectedParking.name}</h3>
                    <button class="modal-close" onclick="parkingManager.closeSpotSelectionModal()">&times;</button>
                </div>
                <div class="modal-body">
                    <p class="modal-description">Sélectionnez la place de votre choix :</p>
                    <div class="spots-grid">
                        ${spotsHTML}
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        
        // Afficher la modal
        setTimeout(() => {
            modal.classList.add('show');
        }, 100);
    }

    closeSpotSelectionModal() {
        const modal = document.getElementById('spotSelectionModal');
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.remove();
            }, 300);
        }
    }

    async selectSpot(spotId, spotNumber) {
        try {
            // Trouver la place sélectionnée
            this.selectedSpot = this.selectedParking.freeSpots.find(spot => spot._id === spotId);
            
            if (!this.selectedSpot) {
                this.showNotification('Place non trouvée', 'error');
                return;
            }

            // Fermer la modal
            this.closeSpotSelectionModal();
            
            // VÉRIFICATION : Empêcher le stationnement multiple
            if (this.isParkingInProgress) {
                this.showNotification('Stationnement déjà en cours, veuillez patienter...', 'warning');
                return;
            }
            
            // Demander confirmation
            if (confirm(`Voulez-vous vous garer dans le parking "${this.selectedParking.name}" à la place ${spotNumber} ?`)) {
                this.isParkingInProgress = true; // Bloquer les clics multiples
                try {
                    await this.parkTruck();
                } finally {
                    this.isParkingInProgress = false; // Débloquer
                }
            }
        } catch (error) {
            console.error('Erreur lors de la sélection de la place:', error);
            this.showNotification('Erreur lors de la sélection', 'error');
        }
    }

    async parkTruck() {
        try {
            const token = localStorage.getItem('authToken');
            
            console.log('🚗 Stationnement à la nouvelle place...'); // Debug
            const response = await fetch(`${CONFIG.api.baseUrl}/trucks/park`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    spotId: this.selectedSpot._id
                })
            });

            if (response.ok) {
                const result = await response.json();
                this.showNotification(result.message || 'Camion garé avec succès !', 'success');
                
                // Recharger les données
                await this.loadCurrentParking();
                await this.loadAvailableParkings();
                
                // Réinitialiser la sélection
                this.selectedParking = null;
                this.selectedSpot = null;
            } else {
                const error = await response.json();
                this.showNotification(error.message || 'Erreur lors du stationnement', 'error');
            }
        } catch (error) {
            console.error('❌ Erreur lors du stationnement:', error);
            this.showNotification('Erreur de connexion', 'error');
        }
    }

    showNotification(message, type = 'info') {
        const container = document.getElementById('notificationContainer');
        if (!container) return;

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;

        container.appendChild(notification);

        // Afficher la notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        // Masquer et supprimer la notification
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Initialiser le gestionnaire de parking quand la page est chargée
document.addEventListener('DOMContentLoaded', () => {
    window.parkingManager = new ParkingManager();
});
