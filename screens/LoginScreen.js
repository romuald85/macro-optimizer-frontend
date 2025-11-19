import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
// Nous allons utiliser AsyncStorage pour stocker le jeton pour le moment.
import AsyncStorage from '@react-native-async-storage/async-storage'; 
import { BASE_API_URL } from '../config/api'; 

const LoginScreen = ({ navigation, setIsLoggedIn }) => {
    const [email, setEmail] = useState('');
    const [motDePasse, setMotDePasse] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !motDePasse) {
            Alert.alert("Erreur", "Veuillez entrer votre email et votre mot de passe.");
            return;
        }

        setIsLoading(true);
        
        try {
            const response = await fetch(`${BASE_API_URL}/utilisateurs/connexion`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    mot_de_passe: motDePasse,
                }),
            });

            const data = await response.json();
            
            if (response.ok) {
                await AsyncStorage.setItem('userToken', data.token);
                
                Alert.alert("Succès", "Connexion réussie !");
                
                // LA LIGNE CLÉ : DÉCLENCHEZ LA MISE À JOUR DE L'ÉTAT DANS App.js
                setIsLoggedIn(true); 
    
            } else {
                Alert.alert("Erreur de connexion", data.error || "Identifiants invalides.");
            }

        } catch (error) {
            console.error('Erreur réseau lors de la connexion:', error);
            Alert.alert("Erreur Réseau", "Impossible de contacter le serveur.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Connexion</Text>
            
            <TextInput style={styles.input} placeholder="Email" onChangeText={setEmail} value={email} keyboardType="email-address" autoCapitalize="none" />
            <TextInput style={styles.input} placeholder="Mot de passe" onChangeText={setMotDePasse} value={motDePasse} secureTextEntry={true} />
            
            <Button 
                title={isLoading ? "Connexion en cours..." : "Se connecter"} 
                onPress={handleLogin} 
                disabled={isLoading}
            />

            <View style={styles.spacer} />

            <Button 
                title="Pas de compte ? Inscrivez-vous" 
                onPress={() => navigation.navigate('Signup')} 
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'stretch', // Utiliser stretch pour que les inputs prennent toute la largeur
        padding: 30,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 40,
        textAlign: 'center',
    },
    input: {
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 15,
        fontSize: 16,
    },
    spacer: {
        height: 20,
    }
});

export default LoginScreen;