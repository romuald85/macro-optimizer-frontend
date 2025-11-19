// Remplacez [VOTRE_IP_LOCALE] par l'adresse que vous avez trouvée (ex: 192.168.1.50)
const IP_ADDRESS = 'http://192.168.1.167:3001'; 

// Exportez l'URL de base de l'API
export const BASE_API_URL = `${IP_ADDRESS}/api`; 

// Exemples d'endpoints que vous utiliserez dans l'application
export const ENDPOINTS = {
    inscription: '/utilisateurs/inscription',
    connexion: '/utilisateurs/connexion',
    aliments: '/aliments',
    restes: '/restes',
    optimisation: '/optimisation'
};