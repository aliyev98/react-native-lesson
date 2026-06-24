import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/cardSlice';

interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

export default function ProductDetailScreen() {
    // 1. URL-dən dinamik olaraq gələn [id] parametrini tuturuq
    const { id } = useLocalSearchParams();
    const dispatch = useDispatch();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    // 2. id dəyişdikcə (və ya səhifə açılanda) həmin məhsulun özəl API-na sorğu atırıq
    useEffect(() => {
        if (id) {
            fetch(`https://fakestoreapi.com/products/${id}`)
                .then((res) => res.json())
                .then((data) => {
                    setProduct(data);
                    setLoading(false);
                })
                .catch((err) => {
                    console.error("Məhsul tapılmadı:", err);
                    setLoading(false);
                });
        }
    }, [id]);

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#007AFF" />
            </View>
        );
    }

    if (!product) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>Məhsul tapılmadı! ❌</Text>
            </View>
        );
    }

    return (
        // Məhsul təsviri uzun ola bilər, ona görə bütün səhifəni ScrollView ilə bürüyürük
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {/* Məhsul Şəkli */}
            <Image source={{ uri: product.image }} style={styles.image} />

            <View style={styles.infoContainer}>
                {/* Kateqoriya */}
                <Text style={styles.category}>{product.category.toUpperCase()}</Text>

                {/* Başlıq */}
                <Text style={styles.title}>{product.title}</Text>

                {/* Qiymət */}
                <Text style={styles.price}>${product.price.toFixed(2)}</Text>

                {/* Xətt (Ayırıcı) */}
                <View style={styles.divider} />

                {/* Açıqlama */}
                <Text style={styles.descriptionHeader}>Məhsul Haqqında</Text>
                <Text style={styles.description}>{product.description}</Text>
            </View>

            {/* Səbətə Əlavə Et Düyməsi */}
            <TouchableOpacity
                style={styles.addToCartButton}
                onPress={() => {
                    if (product) {
                        // Redux action-ı işə salırıq və məhsul məlumatlarını göndəririk
                        dispatch(addToCart({
                            id: product.id,
                            title: product.title,
                            price: product.price,
                            image: product.image
                        }));
                        alert('Məhsul səbətə əlavə olundu! 🎉');
                    }
                }}
            >
                <Text style={styles.buttonText}>Səbətə Əlavə Et 🛒</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    content: { paddingBottom: 30 },
    centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    errorText: { fontSize: 18, color: 'red', fontWeight: 'bold' },
    image: {
        width: '100%',
        height: 350,
        resizeMode: 'contain',
        backgroundColor: '#fff',
        marginTop: 20,
    },
    infoContainer: { padding: 20 },
    category: { fontSize: 12, fontWeight: 'bold', color: '#888', letterSpacing: 1 },
    title: { fontSize: 22, fontWeight: 'bold', color: '#333', marginTop: 8 },
    price: { fontSize: 24, fontWeight: 'bold', color: '#007AFF', marginTop: 10 },
    divider: { height: 1, backgroundColor: '#eee', marginVertical: 20 },
    descriptionHeader: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 8 },
    description: { fontSize: 15, color: '#666', lineHeight: 22 },
    addToCartButton: {
        backgroundColor: '#007AFF',
        marginHorizontal: 20,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10,
        // Düymə kölgəsi
        elevation: 3,
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});