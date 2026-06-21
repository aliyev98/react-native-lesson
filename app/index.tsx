import { View, Text, StyleSheet, FlatList } from 'react-native';

export default function HomeScreen() {
    // Göstərmək istədiyimiz saxta (mock) data massivi
    const programmingLanguages = [
        { id: '1', name: 'JavaScript' },
        { id: '2', name: 'TypeScript' },
        { id: '3', name: 'React Native' },
        { id: '4', name: 'Swift' },
        { id: '5', name: 'Kotlin' },
        { id: '6', name: 'TypeScript' },
        { id: '7', name: 'React Native' },
        { id: '8', name: 'Swift' },
        { id: '9', name: 'Kotlin' },
    ];

    return (
        <View style={styles.container}>
            <Text style={styles.headerText}>Proqramlaşdırma dilləri</Text>

            <FlatList
                data={programmingLanguages}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.listItem}>
                        <Text style={styles.itemText}>{item.name}</Text>
                    </View>
                )}
            />

            <View>
                <Text>Footer</Text>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        paddingTop: 50, // Yuxarıdakı status bardan aşağı düşməsi üçün
    },
    headerText: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },
    listItem: {
        backgroundColor: '#fff',
        padding: 20,
        marginVertical: 8, // Elementlərin bir-birindən üst-alt məsafəsi
        marginHorizontal: 16, // Sağ və soldan məsafə
        borderRadius: 10,
        borderLeftWidth: 5,
        borderLeftColor: '#007AFF', // Sol tərəfə mavi xətt effekti
    },
    itemText: {
        fontSize: 18,
        fontWeight: '500',
    },
});