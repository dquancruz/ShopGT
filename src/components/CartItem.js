import { Image, StyleSheet, Text, View } from 'react-native';

import QuantitySelector from './QuantitySelector';
import { colors } from '../theme/colors';
import { radius, shadow, spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { formatPrice } from '../utils/formatPrice';

// Fila del carrito: imagen, nombre, precio unitario, subtotal y controles de cantidad.
// El subtotal (precio x cantidad) se recalcula solo cuando cambia la cantidad.
// Props:
//   item: producto del carrito con su cantidad ({ id, title, thumbnail, price, quantity, ... })
// Ejemplo de uso:
//   <FlatList data={items} renderItem={({ item }) => <CartItem item={item} />} />
export default function CartItem({ item }) {
  if (!item) return null;

  // Los precios siempre se pasan a formatPrice en dólares, como vienen de la API.
  const subtotal = item.price * item.quantity;

  return (
    <View style={styles.tarjeta}>
      <Image source={{ uri: item.thumbnail }} style={styles.imagen} resizeMode="contain" />

      <View style={styles.info}>
        <Text style={styles.nombre} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.precioUnitario}>{formatPrice(item.price)} c/u</Text>

        <View style={styles.filaInferior}>
          <View style={styles.subtotal}>
            <Text style={styles.etiqueta}>Subtotal</Text>
            <Text style={styles.precio}>{formatPrice(subtotal)}</Text>
          </View>
        </View>

        <View style={styles.controles}>
          <QuantitySelector productId={item.id} quantity={item.quantity} title={item.title} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadow.card,
  },
  imagen: {
    width: 96,
    height: 96,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
  },
  nombre: {
    ...typography.body,
    color: colors.text,
  },
  precioUnitario: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  filaInferior: {
    marginTop: spacing.sm,
  },
  subtotal: {
    flexShrink: 1,
  },
  etiqueta: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  precio: {
    ...typography.price,
    color: colors.primary,
  },
  controles: {
    marginTop: spacing.sm,
    alignItems: 'flex-end',
  },
});
