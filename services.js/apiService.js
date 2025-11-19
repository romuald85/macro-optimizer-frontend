import AsyncStorage from '@react-native-async-storage/async-storage';
import { BASE_API_URL } from '../config/api'; 

/**
 * Fonction utilitaire pour effectuer un appel GET authentifié
 * @param {string} endpoint - L'endpoint de l'API (ex: '/restes')
 * @returns {Promise<object>} - Les données de la réponse JSON
 */
export const fetchAuthenticated = async (endpoint) => {
    // 1. Récupérer le jeton JWT
    const token = await AsyncStorage.getItem('userToken');

    if (!token) {
        throw new Error("L'utilisateur n'est pas authentifié.");
    }

    // 2. Construire l'URL complète
    const url = `${BASE_API_URL}${endpoint}`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                // Ajouter le jeton dans l'en-tête Authorization
                'Authorization': `Bearer ${token}`, 
                'Content-Type': 'application/json',
            },
        });

        const data = await response.json();

        // 3. Gestion des erreurs HTTP (y compris 401 Unauthorized)
        if (!response.ok) {
            // Si le token est expiré ou invalide (401)
            if (response.status === 401) {
                // Optionnel : Retirer le token expiré pour forcer la déconnexion
                await AsyncStorage.removeItem('userToken'); 
                // Pour l'instant on se contente de remonter l'erreur au composant
            }
            throw new Error(data.error || `Erreur de l'API: ${response.status}`);
        }

        return data; // Retourne les données (ex: la liste des restes)

    } catch (error) {
        // Remonter l'erreur pour qu'elle soit gérée dans le composant
        throw error;
    }
};

// Fonction spécifique pour récupérer l'inventaire
export const getInventory = () => fetchAuthenticated('/restes');

// Vous ajouterez d'autres fonctions ici : addRest, updateRest, getOptimization, etc.