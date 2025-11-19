import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import { getInventory } from '../services/apiService'; 
// Assurez-vous que le chemin d'accès au service est correct (ex: ../services/apiService)

const InventoryScreen = () => {
    const [restes, setRestes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchInventory = async () => {
            try {
                const data = await getInventory();
                // Le backend renvoie { restes: [...] }
                setRestes(data.restes || []); 
            } catch (error) {
                console.error("Erreur de récupération de l'inventaire:", error);
                Alert.alert("Erreur", error.message || "Échec de la connexion au serveur d'inventaire.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchInventory();
    }, []); // Le tableau vide assure que l'appel est fait une seule fois au montage

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#0000ff" />
                <Text style={styles.loadingText}>Chargement de l'inventaire...</Text>
            </View>
        );
    }

    if (restes.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.title}>Inventaire Vide</Text>
                <Text>Vous n'avez pas encore de restes enregistrés.</Text>
                {/* Ici viendra le bouton pour ajouter un reste */}
            </View>
        );
    }

    // Fonction de rendu d'un élément de la liste
    const renderItem = ({ item }) => (
        <View style={styles.itemContainer}>
            <Text style={styles.itemText}>{item.nom_aliment}</Text>
            <Text style={styles.itemDetails}>{item.quantite_disponible} {item.unite_mesure}</Text>
        </View>
    );

    return (
        <View style={styles.listContainer}>
            <Text style={styles.header}>Vos Restes Actuels ({restes.length})</Text>
            <FlatList
                data={restes}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                contentContainerStyle={{ paddingBottom: 20 }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    loadingText: { marginTop: 10 },
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
    listContainer: { flex: 1, padding: 10, backgroundColor: '#fff' },
    header: { fontSize: 18, fontWeight: 'bold', marginVertical: 10 },
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    itemText: { fontSize: 16, fontWeight: '600' },
    itemDetails: { fontSize: 14, color: '#555' },
});

export default InventoryScreen;