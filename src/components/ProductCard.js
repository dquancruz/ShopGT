import React, { useState } from 'react';

import { View, Text, Image, Pressable, StyleSheet, ActivityIndicator, ToastAndroid } from 'react-native';

import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, radius, shadow } from '../theme/spacing';
import { formatPrice } from '../utils/formatPrice';

export default function ProductCard({
  producto,
  alAgregarAlCarrito,
  alPresionar,
}) {
  const [favorito, setFavorito] = useState(false);
  const [cargando, setCargando] = useState(true);
  if (!producto) return null;
  const agotado = Number(producto.stock) <= 0;
  return (
    <View style={estilos.tarjeta}>
      <Pressable
        onPress={() => alPresionar?.(producto)}
        style={estilos.contenido}
      >
        <View style={estilos.contenedorImagen}>
          {cargando && (
            <ActivityIndicator
              size="large"
              color={colors.primary}
              style={estilos.indicadorCarga}
            />
          )}

          <Image
            source={{ uri: producto.thumbnail }}
            style={estilos.imagen}
            resizeMode="contain"
            onLoad={() => setCargando(false)}
          />
        </View>

        <Pressable
          style={estilos.botonFavorito}
          onPress={() => setFavorito(!favorito)}
        >
          <Text style={[
            estilos.corazon,
            favorito && estilos.corazonActivo
          ]}>
            {favorito ? '♥' : '♡'}
          </Text>
        </Pressable>

        <Text style={estilos.categoria} numberOfLines={1}>
          {producto.category}
        </Text>

        <Text style={estilos.nombre} numberOfLines={2}>
          {producto.title}
        </Text>



        <View style={estilos.contenedorValoracion}>
          <Text style={estilos.estrella}>★</Text>
          <Text style={estilos.valoracion}>
            {Number(producto.rating || 0).toFixed(1)}
          </Text>
        </View>

        <View style={estilos.contenedorPrecio}>
          <Text style={estilos.precio}>
            {formatPrice(producto.price)}
          </Text>

          <Pressable
            style={({ pressed }) => [
              estilos.botonAgregar,
              pressed && estilos.botonPresionado,
              agotado && estilos.botonDeshabilitado
            ]}
            onPress={() => {
              alAgregarAlCarrito?.(producto);
              ToastAndroid.show('Agregado al carrito', ToastAndroid.SHORT);
            }}
            disabled={agotado}
            accessibilityRole="button"
            accessibilityLabel={
              agotado ? `${producto.title} agotado` : `Agregar ${producto.title} al carrito`
            }
          >
            <Text style={estilos.textoBoton}>+</Text>
          </Pressable>
        </View>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  tarjeta: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.sm,
    margin: spacing.xs,
    ...shadow.card,
  },

  contenido: {
    width: '100%',
  },

  imagen: {
    width: '100%',
    height: 150,
    borderRadius: radius.lg,
    backgroundColor: colors.background,
  },

  nombre: {
    ...typography.bodyBold,
    fontSize: 14,
    color: colors.text,
    marginTop: spacing.xs,
    minHeight: 36,
  },

  categoria: {
    ...typography.small,
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },

  contenedorValoracion: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },

  estrella: {
    color: colors.rating,
    fontSize: 14,
    marginRight: spacing.xxs,
  },

  valoracion: {
    ...typography.caption,
    fontSize: 11,
    color: colors.textSecondary,
  },

  precio: {
    ...typography.price,
    fontSize: 21,
    color: colors.primary,
    flex: 1,
  },

  contenedorPrecio: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },

  botonAgregar: {
    width: 44,
    height: 44,
    backgroundColor: colors.accent,
    borderRadius: radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadow.button,
  },

  textoBoton: {
    fontSize: 28,
    fontWeight: '600',
    color: colors.onAccent,
    lineHeight: 32,
  },

  botonFavorito: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    ...shadow.card,
  },

  corazon: {
    fontSize: 27,
    color: colors.primary,
    lineHeight: 32,
  },

  corazonActivo: {
    color: '#E53935',
  },

  contenedorImagen: {
    position: 'relative',
    width: '100%',
    height: 150,
    justifyContent: 'center',
  },

  indicadorCarga: {
    position: 'absolute',
    alignSelf: 'center',
    zIndex: 1,
  },

  botonDeshabilitado: {
    backgroundColor: colors.disabled,
    opacity: 0.7,
  },

  botonPresionado: {
    backgroundColor: colors.accentPressed,
    transform: [{ scale: 0.92 }],
  },
});
