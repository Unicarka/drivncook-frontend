// Utilitaires pour les appels API avec refresh automatique du token

/**
 * Effectue une requête fetch avec gestion automatique du refresh du token
 * @param {string} url - L'URL de l'API
 * @param {Object} options - Les options de la requête fetch
 * @returns {Promise} - La réponse de l'API
 */
async function fetchWithTokenRefresh(url, options = {}) {
    // Ajouter le token d'authentification
    const token = localStorage.getItem('authToken');
    if (token) {
        options.headers = {
            ...options.headers,
            'Authorization': `Bearer ${token}`
        };
    }

    try {
        // Première tentative
        const response = await fetch(url, options);
        
        // Si c'est un 403 avec "Token expired", essayer de refresh
        if (response.status === 403) {
            const errorData = await response.json();
            if (errorData.message && errorData.message.includes('Token expired')) {
                console.log('🔄 Token expiré, tentative de refresh...');
                
                // Essayer de refresh le token
                const refreshSuccess = await refreshToken();
                if (refreshSuccess) {
                    // Nouvelle tentative avec le nouveau token
                    const newToken = localStorage.getItem('authToken');
                    options.headers = {
                        ...options.headers,
                        'Authorization': `Bearer ${newToken}`
                    };
                    
                    const retryResponse = await fetch(url, options);
                    return retryResponse;
                } else {
                    // Refresh échoué, rediriger vers login
                    console.log('❌ Refresh du token échoué, redirection vers login');
                    localStorage.clear();
                    window.location.href = 'login.html';
                    return;
                }
            }
        }
        
        return response;
    } catch (error) {
        console.error('Erreur lors de la requête API:', error);
        throw error;
    }
}

/**
 * Refresh le token d'authentification
 * @returns {boolean} - true si le refresh a réussi, false sinon
 */
async function refreshToken() {
    try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) {
            console.log('❌ Aucun refresh token disponible');
            return false;
        }

        const response = await fetch('http://localhost:8000/users/refresh', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ refreshToken })
        });

        if (response.ok) {
            const data = await response.json();
            if (data.token) {
                // Mettre à jour le token
                localStorage.setItem('authToken', data.token);
                console.log('✅ Token refreshé avec succès');
                return true;
            }
        }
        
        console.log('❌ Échec du refresh du token');
        return false;
    } catch (error) {
        console.error('Erreur lors du refresh du token:', error);
        return false;
    }
}

// Exporter les fonctions
window.fetchWithTokenRefresh = fetchWithTokenRefresh;
window.refreshToken = refreshToken;
