//T19

import React, { useEffect, useState, useCallback } from 'react'; 
import { View, Text, StyleSheet } from 'react-native';
import ImageGallery from '../components/ImageGallery';

import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { getProductById } from '../api/dummyjson'; // AJUSTAR: ruta/nombre real en src/api
import { colors } from '../theme/colors';

export default function ProductDetailScreen({ route, navigation }) {
  const { id } = route.params;

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    try {
      setCargando(true);
      setError(null);
      const data = await getProductById(id);
      setProducto(data);
      navigation.setOptions({ title: data.title }); // título = nombre del producto
    } catch (e) {
      setError('No se pudo cargar el producto.');
    } finally {
      setCargando(false);
    }
  }, [id, navigation]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  if (cargando) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={cargar} />; // AJUSTAR props

 return (
    <View style={estilos.pantalla}>
      <ImageGallery
        images={producto.images?.length ? producto.images : [producto.thumbnail]}
      />
      <Text style={estilos.nombre}>{producto.title}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
    pantalla: { flex: 1, backgroundColor: colors.background },
  nombre: { fontSize: 22, fontWeight: '700', color: colors.text, padding: 16 },
});