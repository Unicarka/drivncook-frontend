// Fichier de configuration centralisant toutes les valeurs utilisées dans le projet

const CONFIG = {
    // URLs de l'API backend
    api: {
        baseUrl: 'http://localhost:8000',
        endpoints: {
            login: '/users/login',
            register: '/users/register',
            logout: '/users/logout',
            refreshToken: '/users/refresh',
            users: '/users'
        }
    },
    
    // Sélecteurs pour tous les fichiers
    selectors: {
        // Navigation et UI générale
        navToggle: '.nav-toggle',
        navMenu: '.nav-menu',
        navLink: '.nav-link',
        anchorLinks: 'a[href^="#"]',
        formButton: '.form-button',
        logoutBtn: '#logoutBtn',
        
        // Formulaires camions
        addTruckForm: '#addTruckForm',
        truckId: '#truckId',
        truckModel: '#truckModel',
        truckYear: '#truckYear',
        truckStatus: '#truckStatus',
        truckLocation: '#truckLocation',
        truckDriver: '#truckDriver',
        
        // Formulaires achats
        newPurchaseForm: '#newPurchaseForm',
        supplier: '#supplier',
        product: '#product',
        quantity: '#quantity',
        unit: '#unit',
        price: '#price',
        franchise: '#franchise',
        deliveryDate: '#deliveryDate',
        notes: '#notes',
        
        // Login et authentification
        loginForm: '#loginForm',
        registerForm: '#registerForm',
        forgotPasswordForm: '#forgotPasswordForm',
        showRegisterBtn: '#showRegisterBtn',
        forgotPasswordLink: '#forgotPasswordLink',
        registerModal: '#registerModal',
        forgotPasswordModal: '#forgotPasswordModal',
        closeRegisterModal: '#closeRegisterModal',
        closeForgotModal: '#closeForgotModal',
        cancelRegister: '#cancelRegister',
        cancelForgot: '#cancelForgot',
        
        // Franchise
        loginSection: '#loginSection',
        franchiseDashboard: '#franchiseDashboard',
        editProfileBtn: '#editProfileBtn',
        newOrderBtn: '#newOrderBtn',
        periodSelect: '#periodSelect',
        email: '#email',
        password: '#password',
        franchiseName: '#franchiseName',
        
        // Modals et formulaires franchise
        newOrderForm: '#newOrderForm',
        products: '#products',
        amount: '#amount',
    },
    
    // Messages d'interface
    messages: {
        // Messages généraux
        truckAdded: 'Camion ajouté avec succès!',
        purchaseCreated: 'Commande créée avec succès!',
        loading: 'Chargement...',
        connection: 'Connexion...',
        
        // Messages de connexion
        loginSuccess: 'Connexion réussie !',
        loginError: 'Email ou mot de passe incorrect',
        loginErrorGeneric: 'Erreur de connexion. Veuillez réessayer.',
        logoutSuccess: 'Déconnexion réussie',
        accountCreated: 'Compte créé avec succès',
        emailSent: 'Email envoyé avec succès',
        allFieldsRequired: 'Tous les champs sont requis',
        emailRequired: 'Email requis',
        
        // Messages franchise
        franchiseLoginSuccess: 'Connexion réussie !',
        franchiseLoginError: 'Email ou mot de passe incorrect',
        orderCreated: 'Commande créée avec succès !',
        
        // Messages de développement
        featureInDevelopment: 'Fonctionnalité en cours de développement',
    },
    
    // Configuration des notifications
    notification: {
        successBg: '#d4edda',
        errorBg: '#f8d7da',
        infoBg: '#d1ecf1',
        successColor: '#155724',
        errorColor: '#721c24',
        infoColor: '#0c5460',
        top: '100px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        zIndex: 10000,
        maxWidth: '300px',
        transition: 'transform 0.3s ease',
        showDuration: 3000,
        animationDuration: 300,
    },
    
    // URLs
    urls: {
        login: 'login.html',
        dashboard: 'dashboard.html',
        franchise: 'franchise.html',
    },
    
    // Clés de stockage local
    localStorageKeys: {
        isLoggedIn: 'isLoggedIn',
        userType: 'userType',
        userEmail: 'userEmail',
        userName: 'userName',
        rememberMe: 'rememberMe',
        franchiseLoggedIn: 'franchiseLoggedIn',
        franchiseEmail: 'franchiseEmail',
    },
    
    // Expressions régulières
    regex: {
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^[\+]?[0-9\s\-\(\)]{10,}$/,
    },
    
    // Données de démonstration
    demo: {
        admin: {
            email: 'admin@drivncook.com',
            password: 'admin123',
            userName: 'Administrateur',
            userType: 'admin'
        },
        franchise: {
            email: 'franchise@drivncook.com',
            password: 'franchise123',
            userName: 'Jean Dupont',
            userType: 'franchise'
        },
        demoFranchise: {
            email: 'demo@franchise.com',
            password: 'password123'
        }
    },
    
    // Données de statistiques (franchise)
    salesData: {
        current: {
            burgers: { quantity: 89, revenue: 1335, percentage: 54.5, evolution: '+12%' },
            sandwiches: { quantity: 45, revenue: 585, percentage: 23.9, evolution: '+8%' },
            drinks: { quantity: 156, revenue: 312, percentage: 12.7, evolution: 'Stable' },
            desserts: { quantity: 34, revenue: 218, percentage: 8.9, evolution: '+15%' }
        },
        previous: {
            burgers: { quantity: 78, revenue: 1170, percentage: 52.1, evolution: '+5%' },
            sandwiches: { quantity: 42, revenue: 546, percentage: 24.3, evolution: '+3%' },
            drinks: { quantity: 145, revenue: 290, percentage: 12.9, evolution: '-2%' },
            desserts: { quantity: 28, revenue: 196, percentage: 8.7, evolution: '+8%' }
        },
        month: {
            burgers: { quantity: 342, revenue: 5130, percentage: 53.2, evolution: '+18%' },
            sandwiches: { quantity: 187, revenue: 2431, percentage: 25.2, evolution: '+12%' },
            drinks: { quantity: 623, revenue: 1246, percentage: 12.9, evolution: '+5%' },
            desserts: { quantity: 145, revenue: 870, percentage: 8.7, evolution: '+22%' }
        }
    },
    
    // Fournisseurs
    suppliers: [
        'Metro',
        'Boissons Plus',
        'Desserts Express',
        'Viandes Premium',
        'Sysco France',
        'Brake France',
        'Fournisseur Local'
    ],
    
    // Données de démonstration pour les tableaux
    demoData: {
        // Données du dashboard
        dashboard: {
            stats: {
                activeTrucks: 156,
                activeFranchises: 52,
                monthlyRevenue: '€45,230',
                maintenanceTrucks: 8
            },
            recentActivity: [
                {
                    franchise: 'Restaurant Paris Nord',
                    truck: 'CAM-001',
                    activity: 'Livraison terminée',
                    status: 'Terminé',
                    date: '2025-01-15 14:30'
                },
                {
                    franchise: 'Restaurant Lyon Centre',
                    truck: 'CAM-023',
                    activity: 'Maintenance préventive',
                    status: 'En cours',
                    date: '2025-01-15 13:15'
                },
                {
                    franchise: 'Restaurant Marseille Sud',
                    truck: 'CAM-045',
                    activity: 'Approvisionnement',
                    status: 'En cours',
                    date: '2025-01-15 12:45'
                }
            ],
            franchisePerformance: [
                {
                    franchise: 'Restaurant Paris Nord',
                    monthlySales: '€12,450',
                    deliveries: 156,
                    satisfaction: '4.8/5',
                    performance: 'Excellent'
                },
                {
                    franchise: 'Restaurant Lyon Centre',
                    monthlySales: '€9,870',
                    deliveries: 134,
                    satisfaction: '4.6/5',
                    performance: 'Bon'
                },
                {
                    franchise: 'Restaurant Marseille Sud',
                    monthlySales: '€8,230',
                    deliveries: 98,
                    satisfaction: '4.2/5',
                    performance: 'Moyen'
                },
                {
                    franchise: 'Restaurant Toulouse Est',
                    monthlySales: '€7,650',
                    deliveries: 87,
                    satisfaction: '3.9/5',
                    performance: 'À améliorer'
                }
            ]
        },
        
        // Données des ventes
        sales: {
            topProducts: [
                {
                    product: 'Burger Classique',
                    quantity: 1247,
                    revenue: '€18,705',
                    averagePrice: '€15.00',
                    mainFranchise: 'Paris Nord',
                    trend: '+12%'
                },
                {
                    product: 'Pizza Margherita',
                    quantity: 892,
                    revenue: '€13,380',
                    averagePrice: '€15.00',
                    mainFranchise: 'Lyon Centre',
                    trend: '+8%'
                },
                {
                    product: 'Salade César',
                    quantity: 654,
                    revenue: '€8,502',
                    averagePrice: '€13.00',
                    mainFranchise: 'Marseille Sud',
                    trend: 'Stable'
                }
            ],
            recentOrders: [
                {
                    id: 'CMD-2025-001',
                    franchise: 'Paris Nord',
                    customer: 'Marie Dubois',
                    items: 'Burger Classique + Frites',
                    amount: '€18.50',
                    date: '2025-01-15 14:45',
                    status: 'Livré',
                    rating: '5/5'
                },
                {
                    id: 'CMD-2025-002',
                    franchise: 'Lyon Centre',
                    customer: 'Thomas Leroy',
                    items: 'Pizza Margherita + Boisson',
                    amount: '€19.80',
                    date: '2025-01-15 14:20',
                    status: 'En livraison',
                    rating: '-'
                },
                {
                    id: 'CMD-2025-003',
                    franchise: 'Marseille Sud',
                    customer: 'Pierre Durand',
                    items: 'Salade César + Boisson',
                    amount: '€16.50',
                    date: '2025-01-15 13:20',
                    status: 'En préparation',
                    rating: '-'
                }
            ],
            customerSatisfaction: [
                {
                    franchise: 'Restaurant Paris Nord',
                    rating: '4.8/5',
                    totalReviews: 342,
                    excellent: '287 (84%)',
                    good: '41 (12%)',
                    average: '10 (3%)',
                    poor: '3 (1%)',
                    veryPoor: '1 (0%)',
                    trend: '+0.2'
                },
                {
                    franchise: 'Restaurant Lyon Centre',
                    rating: '4.6/5',
                    totalReviews: 287,
                    excellent: '215 (75%)',
                    good: '52 (18%)',
                    average: '15 (5%)',
                    poor: '4 (1%)',
                    veryPoor: '1 (0%)',
                    trend: '+0.1'
                },
                {
                    franchise: 'Restaurant Marseille Sud',
                    rating: '4.2/5',
                    totalReviews: 198,
                    excellent: '125 (63%)',
                    good: '45 (23%)',
                    average: '20 (10%)',
                    poor: '6 (3%)',
                    veryPoor: '2 (1%)',
                    trend: 'Stable'
                }
            ]
        },
        
        // Données des camions
        trucks: [
            {
                id: 'CAM-001',
                model: 'Renault Master',
                year: 2023,
                status: 'Actif',
                location: 'Paris Nord',
                driver: 'Jean Dupont',
                dateAdded: '2025-01-10'
            },
            {
                id: 'CAM-002',
                model: 'Peugeot Boxer',
                year: 2022,
                status: 'Actif',
                location: 'Lyon Centre',
                driver: 'Marie Martin',
                dateAdded: '2025-01-08'
            },
            {
                id: 'CAM-003',
                model: 'Ford Transit',
                year: 2023,
                status: 'Maintenance',
                location: 'Marseille Sud',
                driver: 'Pierre Durand',
                dateAdded: '2025-01-15'
            },
            {
                id: 'CAM-004',
                model: 'Mercedes Sprinter',
                year: 2021,
                status: 'Hors Service',
                location: 'Toulouse Est',
                driver: '-',
                dateAdded: '2024-12-20'
            },
            {
                id: 'CAM-005',
                model: 'Renault Master',
                year: 2023,
                status: 'Actif',
                location: 'Nantes Ouest',
                driver: 'Sophie Bernard',
                dateAdded: '2025-01-12'
            },
            {
                id: 'CAM-006',
                model: 'Peugeot Boxer',
                year: 2022,
                status: 'Maintenance',
                location: 'Bordeaux Centre',
                driver: 'Lucas Moreau',
                dateAdded: '2025-01-14'
            }
        ],
        
        // Données des achats
        purchases: [
            {
                id: 'CMD-2025-001',
                supplier: 'Metro',
                product: 'Viande de bœuf',
                quantity: '50 kg',
                price: '€625.00',
                franchise: 'Paris Nord',
                orderDate: '2025-01-10',
                deliveryDate: '2025-01-16',
                status: 'En cours'
            },
            {
                id: 'CMD-2025-002',
                supplier: 'Sysco France',
                product: 'Légumes frais',
                quantity: '30 kg',
                price: '€180.00',
                franchise: 'Lyon Centre',
                orderDate: '2025-01-12',
                deliveryDate: '2025-01-18',
                status: 'En préparation'
            },
            {
                id: 'CMD-2025-003',
                supplier: 'Brake France',
                product: 'Pain frais',
                quantity: '100 pièces',
                price: '€120.00',
                franchise: 'Marseille Sud',
                orderDate: '2025-01-13',
                deliveryDate: '2025-01-15',
                status: 'En livraison'
            },
            {
                id: 'CMD-2025-004',
                supplier: 'Fournisseur Local',
                product: 'Fromage',
                quantity: '20 kg',
                price: '€240.00',
                franchise: 'Toulouse Est',
                orderDate: '2025-01-14',
                deliveryDate: '2025-01-17',
                status: 'En préparation'
            }
        ],
        
        // Données franchise
        franchise: {
            stats: {
                weeklyRevenue: '€2,450',
                weeklyOrders: 156,
                averageRating: '4.8/5',
                weeklyGrowth: '+8%'
            },
            franchiseName: 'Camion Paris Nord'
        }
    },
    
    // Styles CSS
    styles: {
        login: {
            containerMaxWidth: '450px',
            containerPadding: '40px',
            containerBorderRadius: '12px',
            containerBoxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
            headerColor: '#1a1a2e',
            headerFontSize: '2rem',
            textColor: '#666',
            textFontSize: '1rem',
            formGap: '20px',
            checkboxSize: '16px',
            forgotPasswordColor: '#e74c3c',
            demoBg: '#f8fafc',
            demoBorderColor: '#e74c3c',
            modalBg: 'rgba(0, 0, 0, 0.5)',
            modalContentBg: 'white',
            modalContentPadding: '30px',
            modalContentBorderRadius: '12px',
            modalContentMaxWidth: '500px',
            modalContentBoxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
            modalHeaderBorderColor: '#eee',
            modalHeaderFontSize: '1.5rem',
            modalCloseSize: '24px',
            modalCloseHoverColor: '#e74c3c',
            formActionsGap: '10px',
            mobileMargin: '20px',
            mobilePadding: '30px 20px'
        }
    },
    
    // Délais et timing
    timing: {
        loginDelay: 1000,
        registerDelay: 1500,
        forgotPasswordDelay: 1000,
        loadingTimeout: 2000,
        notificationShowDuration: 3000,
        notificationAnimationDuration: 300
    }
};

// Pour accès global
window.CONFIG = CONFIG;