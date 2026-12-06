import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Pressable, ToastAndroid, StyleSheet } from 'react-native';

import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import ImageGallery from '../components/ImageGallery';
import { getProductById } from '../api/dummyjson';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, radius, touchTarget } from '../theme/spacing';

const STOCK_BAJO = 10;

export default function ProductDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const { addToCart } = useCart();

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [reintento, setReintento] = useState(0);

  useEffect(() => {
    let activo = true;

    getProductById(id)
      .then((data) => {
        if (!activo) return;
        setProducto(data);
        navigation.setOptions({ title: data.title });
      })
      .catch((e) => {
        if (activo) setError(e.message);
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, [id, navigation, reintento]);

  const reintentar = () => {
    setCargando(true);
    setError(null);
    setReintento((n) => n + 1);
  };

  if (cargando) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={reintentar} />;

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
          {agotado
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
  info: { padding: spacing.md },
  nombre: { ...typography.h2, color: colors.text },
  filaPrecio: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm },
  precio: { ...typography.price, color: colors.primary },
  descuento: {
    ...typography.small,
    marginLeft: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.error,
    backgroundColor: colors.surface,
    color: colors.error,
  },
  rating: { ...typography.caption, marginTop: spacing.sm, color: colors.rating },
  stock: { ...typography.caption, marginTop: spacing.sm, color: colors.textSecondary },
  stockBajo: { color: colors.error, fontWeight: typography.fontWeight.bold },
  descripcion: { ...typography.body, marginTop: spacing.md, color: colors.text },
  boton: {
    marginTop: spacing.lg,
    minHeight: touchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.accent,
  },
  botonPresionado: { opacity: 0.8 },
  botonAgotado: { backgroundColor: colors.disabled },
  textoBoton: { ...typography.bodyBold, color: colors.onAccent },
});