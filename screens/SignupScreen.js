import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert } from 'react-native';
// Assurez-vous d'avoir créé ce fichier avec votre IP locale
import { BASE_API_URL } from '../config/api'; 

const SignupScreen = ({ navigation }) => {
    // État pour les informations utilisateur
    const [nomUtilisateur, setNomUtilisateur] = useState('');
    const [email, setEmail] = useState('');
    const [motDePasse, setMotDePasse] = useState('');

    // État pour les objectifs nutritionnels (MVP)
    const [calories, setCalories] = useState('2000'); // Valeur par défaut
    const [proteines, setProteines] = useState('150');
    const [glucides, setGlucides] = useState('250');
    const [lipides, setLipides] = useState('70');
    
    // État de chargement pour le bouton
    const [isLoading, setIsLoading] = useState(false); 

    const handleSignup = async () => {
        if (!nomUtilisateur || !email || !motDePasse) {
            Alert.alert("Erreur", "Veuillez remplir tous les champs obligatoires (Nom, Email, Mot de passe).");
            return;
        }

        setIsLoading(true);
        
        try {
            const response = await fetch(`${BASE_API_URL}/utilisateurs/inscription`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nom_utilisateur: nomUtilisateur,
                    email: email,
                    mot_de_passe: motDePasse,
                    objectifs: {
                        calories: parseInt(calories),
                        proteines: parseInt(proteines),
                        glucides: parseInt(glucides),
                        lipides: parseInt(lipides),
                    }
                }),
            });

            const data = await response.json();
            
            if (response.ok) {
                Alert.alert("Succès", "Compte créé ! Vous pouvez maintenant vous connecter.");
                navigation.navigate('Login'); // Redirige vers l'écran de connexion
            } else {
                // Gestion des erreurs du backend (ex: Email déjà utilisé)
                Alert.alert("Erreur d'inscription", data.error || "Une erreur est survenue.");
            }

        } catch (error) {
            console.error('Erreur réseau lors de l\'inscription:', error);
            Alert.alert("Erreur Réseau", "Impossible de contacter le serveur. Votre backend est-il lancé ?");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Créer votre compte</Text>

            {/* Champs d'identité */}
            <TextInput style={styles.input} placeholder="Nom d'utilisateur" onChangeText={setNomUtilisateur} value={nomUtilisateur} />
            <TextInput style={styles.input} placeholder="Email" onChangeText={setEmail} value={email} keyboardType="email-address" autoCapitalize="none" />
            <TextInput style={styles.input} placeholder="Mot de passe" onChangeText={setMotDePasse} value={motDePasse} secureTextEntry={true} />

            <Text style={styles.subtitle}>Objectifs Quotidiens (Macros)</Text>
            {/* Champs des objectifs */}
            <TextInput style={styles.input} placeholder="Calories (kcal)" onChangeText={setCalories} value={calories} keyboardType="numeric" />
            <TextInput style={styles.input} placeholder="Protéines (g)" onChangeText={setProteines} value={proteines} keyboardType="numeric" />
            <TextInput style={styles.input} placeholder="Glucides (g)" onChangeText={setGlucides} value={glucides} keyboardType="numeric" />
            <TextInput style={styles.input} placeholder="Lipides (g)" onChangeText={setLipides} value={lipides} keyboardType="numeric" />
            
            <Button 
                title={isLoading ? "Inscription en cours..." : "S'inscrire et commencer"} 
                onPress={handleSignup} 
                disabled={isLoading}
            />

            <View style={styles.spacer} />
            
            <Button 
                title="Déjà un compte ? Connectez-vous" 
                onPress={() => navigation.navigate('Login')}
            />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '600',
        marginTop: 20,
        marginBottom: 10,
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

export default SignupScreen;