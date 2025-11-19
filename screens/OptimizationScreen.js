import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const OptimizationScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Optimisation des Macros</Text>
            <Text>Affichera la meilleure recette basée sur l'inventaire et les objectifs (API GET /api/optimisation)</Text>
            <Text style={styles.subtitle}>En construction...</Text>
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
    subtitle: {
        marginTop: 20,
        color: '#888',
    }
});

export default OptimizationScreen;