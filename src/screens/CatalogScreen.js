import { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { getProducts } from '../api/dummyjson';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

// TODO T13 (P2): lista de productos con FlatList
export default function CatalogScreen() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarProductos = async () => {
    try {
      setCargando(true);
      setError(null);

      const datos = await getProducts();
      setProductos(datos);
    } catch (err) {
      setError(err.message || 'No se pudieron cargar los productos');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  if (cargando) {
    return <Loader />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={cargarProductos}
      />
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Text>Catálogo</Text>

      <FlatList
        data={productos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard producto={item} />
        )}
        numColumns={2}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
