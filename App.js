import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Utilisé pour vérifier le jeton
import { ActivityIndicator, View } from 'react-native';

// Écrans d'Authentification
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';

// Écrans de l'Application Principale
import InventoryScreen from './screens/InventoryScreen';
import OptimizationScreen from './screens/OptimizationScreen';
import ProfileScreen from './screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// --- 1. Piles de Navigation ---

// Navigation Auth (Login et Signup)
function AuthStack({ setIsLoggedIn }) {
  return (
    <Stack.Navigator 
        initialRouteName="Login" 
        screenOptions={{ headerShown: false }}
    >
      <Stack.Screen 
        name="Login" 
        // UTILISER CHILDREN POUR PASSER setIsLoggedIn À L'ÉCRAN
        children={({ navigation }) => <LoginScreen navigation={navigation} setIsLoggedIn={setIsLoggedIn} />} 
      />
      <Stack.Screen 
        name="Signup" 
        // PASSER setIsLoggedIn à l'écran d'inscription (au cas où on veut le loguer après inscription)
        children={({ navigation }) => <SignupScreen navigation={navigation} setIsLoggedIn={setIsLoggedIn} />} 
      />
    </Stack.Navigator>
  );
}

// Navigation Principale (Barre d'Onglets en bas)
function AppTabs({ setIsLoggedIn }) {
  return (
    <Tab.Navigator
        screenOptions={{ headerShown: true }}
    >
      <Tab.Screen 
        name="Inventaire" 
        component={InventoryScreen} 
        options={{ title: 'Mes Restes' }}
      />
      <Tab.Screen 
        name="Optimisation" 
        component={OptimizationScreen} 
        options={{ title: 'Recettes' }}
      />
      <Tab.Screen 
        name="Profil" 
        // Note : On passe la fonction setIsLoggedIn comme prop à l'écran Profil 
        // pour qu'il puisse déconnecter l'utilisateur.
        children={() => <ProfileScreen setIsLoggedIn={setIsLoggedIn} />} 
        options={{ title: 'Mon Compte' }}
      />
    </Tab.Navigator>
  );
}

// --- 2. Composant Racine Conditionnel ---

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Vérifie le stockage local pour un jeton existant au démarrage
    const checkToken = async () => {
      try {
        const userToken = await AsyncStorage.getItem('userToken');
        // Si un jeton est trouvé, l'utilisateur est considéré comme connecté
        setIsLoggedIn(!!userToken); 
      } catch (e) {
        console.error("Erreur de vérification du jeton", e);
      } finally {
        setIsLoading(false);
      }
    };

    checkToken();
  }, []);

  if (isLoading) {
    // Écran de chargement pendant la vérification du jeton
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isLoggedIn ? (
        <AppTabs setIsLoggedIn={setIsLoggedIn} />
      ) : (
        // PASSER MAINTENANT LA FONCTION setIsLoggedIn À AuthStack
        <AuthStack setIsLoggedIn={setIsLoggedIn} /> 
      )}
    </NavigationContainer>
  );
}