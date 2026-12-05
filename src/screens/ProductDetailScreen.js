import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, ScrollView, Pressable, ToastAndroid, StyleSheet } from 'react-native';

import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import ImageGallery from '../components/ImageGallery';
import { getProductById } from '../api/dummyjson';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import { colors } from '../theme/colors';

const STOCK_BAJO = 10;

export default function ProductDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const { addToCart } = useCart();

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    try {
      setCargando(true);
      setError(null);
      const data = await getProductById(id);
      setProducto(data);
      navigation.setOptions({ title: data.title });
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }, [id, navigation]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  if (cargando) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={cargar} />;

  const stockBajo = producto.stock <= STOCK_BAJO;
  const agotado = producto.stock === 0;

  const agregar = () => {
    if (agotado) return;
    addToCart(producto);
    ToastAndroid.show('Agregado al carrito', ToastAndroid.SHORT);
  };

  return (
    <ScrollView style={estilos.pantalla}>
      <ImageGallery
        images={producto.images?.length ? producto.images : [producto.thumbnail]}
      />

      <View style={estilos.info}>
        <Text style={estilos.nombre}>{producto.title}</Text>

        <View style={estilos.filaPrecio}>
          <Text style={estilos.precio}>{formatPrice(producto.price)}</Text>
          {producto.discountPercentage > 0 && (
            <Text style={estilos.descuento}>
              -{Math.round(producto.discountPercentage)}%
            </Text>
          )}
        </View>

        <Text style={estilos.rating}>
          ★ {Number(producto.rating || 0).toFixed(1)}
        </Text>

        <Text style={[estilos.stock, stockBajo && estilos.stockBajo]}>
          {producto.stock === 0
            ? 'Producto Agotado'
            : stockBajo
              ? `¡Solo quedan ${producto.stock} unidades!`
              : `Stock disponible: ${producto.stock}`}
        </Text>

        <Text style={estilos.descripcion}>{producto.description}</Text>

        <Pressable
          style={({ pressed }) => [
            estilos.boton,
            agotado && estilos.botonAgotado,
            pressed && !agotado && estilos.botonPresionado,
          ]}
          onPress={agregar}
          disabled={agotado}
          accessibilityRole="button"
          accessibilityState={{ disabled: agotado }}
        >
          <Text style={estilos.textoBoton}>
            {agotado ? 'Agotado' : '+ Añadir al carrito'}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.background },
  info: { padding: 16 },
  nombre: { fontSize: 22, fontWeight: '700', color: colors.text },
  filaPrecio: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  precio: { fontSize: 24, fontWeight: '700', color: colors.primary },
  descuento: {
    marginLeft: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: '#FDECEA',
    color: '#C62828',
    fontWeight: '700',
  },
  rating: { marginTop: 8, color: colors.rating, fontWeight: '600' },
  stock: { marginTop: 8, color: colors.textSecondary },
  stockBajo: { color: '#C62828', fontWeight: '700' },
  descripcion: { marginTop: 12, color: colors.text, lineHeight: 22 },
  boton: {
    marginTop: 20,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: colors.accent,
  },
  botonPresionado: { opacity: 0.8 },
  botonAgotado: { backgroundColor: colors.disabled },
  textoBoton: { color: colors.onAccent, fontWeight: '700', fontSize: 16 },
});