import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// Ekranın enini alırıq ki, məhsul qutularının ölçüsünü dinamik hesablayaq
const { width } = Dimensions.get('window');
const columnWidth = (width - 40) / 2; // Ekran enindən kənar boşluqları çıxıb 2-yə bölürük

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export default function HomeScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Məhsullar yüklənərkən xəta:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Məhsullar yüklənir...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2} // 🌟 Siyahını yan-yana 2 sütunlu edən sehirli söz!
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.productCard}
            // Kliklənəndə dinamik olaraq product/[id] səhifəsinə gedirik
            onPress={() => router.push({
              pathname: '/product/[id]',
              params: { id: item.id }
            })}
          >
            {/* Məhsulun Şəkli */}
            <Image source={{ uri: item.image }} style={styles.productImage} />

            {/* Məhsulun Başlığı (Çox uzundursa 2 sətirdən sonra '...' qoyur) */}
            <Text style={styles.productTitle} numberOfLines={2}>
              {item.title}
            </Text>

            {/* Məhsulun Qiyməti */}
            <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 10, fontSize: 16, color: '#666' },
  listContent: { padding: 10 },
  productCard: {
    backgroundColor: '#fff',
    width: columnWidth,
    margin: 5,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    // Kölgə effektləri
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  productImage: {
    width: '100%',
    height: 140,
    resizeMode: 'contain', // Şəkli qutunun içinə əzmədən sığdırır
    marginBottom: 10,
  },
  productTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    height: 40, // İki sətirlik yer ayırırıq ki, dizayn pozulmasın
    textAlign: 'center',
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    marginTop: 8,
  },
});