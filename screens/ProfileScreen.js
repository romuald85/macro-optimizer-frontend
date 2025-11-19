import React from 'react';
import { View, Text, StyleSheet, Button, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileScreen = ({ setIsLoggedIn }) => {
    const handleLogout = async () => {
        await AsyncStorage.removeItem('userToken');
        // Déclenche le re-rendu de App.js pour revenir à l'écran de connexion
        setIsLoggedIn(false); 
        Alert.alert("Déconnexion", "Vous avez été déconnecté.");
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mon Profil</Text>
            <Text>Affichera les objectifs et les réglages de l'utilisateur.</Text>
            
            <View style={styles.logoutButton}>
                <Button 
                    title="Déconnexion" 
                    onPress={handleLogout} 
                    color="red"
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    logoutButton: {
        marginTop: 30,
    }
});

export default ProfileScreen;