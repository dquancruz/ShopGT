import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useCart } from '../context/CartContext';
import { colors } from '../theme/colors';
import { radius, spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

// Tamaño visible de los botones; hitSlop completa el área táctil de 48 px.
const BOTON = 40;
const HIT_SLOP = { top: 4, bottom: 4, left: 4, right: 4 };

// Controles de cantidad de un producto del carrito: botón eliminar y botones - / +.
// Usa el carrito directamente (updateQuantity y removeFromCart).
// Al bajar de 1 a 0 el producto se elimina (así funciona updateQuantity).
// Props:
//   productId: id del producto en el carrito
//   quantity: cantidad actual
//   title: nombre del producto (opcional, para la accesibilidad)
// Ejemplo de uso:
//   <QuantitySelector productId={item.id} quantity={item.quantity} title={item.title} />
export default function QuantitySelector({ productId, quantity, title = 'producto' }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => removeFromCart(productId)}
        hitSlop={HIT_SLOP}
        style={({ pressed }) => [styles.botonEliminar, pressed && styles.presionado]}
        accessibilityRole="button"
        accessibilityLabel={`Eliminar ${title} del carrito`}
      >
        <Text style={styles.iconoEliminar}>🗑</Text>
      </Pressable>

      <View style={styles.selector}>
        <Pressable
          onPress={() => updateQuantity(productId, quantity - 1)}
          hitSlop={HIT_SLOP}
          style={({ pressed }) => [styles.boton, pressed && styles.presionado]}
          accessibilityRole="button"
          accessibilityLabel={`Quitar una unidad de ${title}`}
        >
          <Text style={styles.signo}>−</Text>
        </Pressable>

        <Text style={styles.cantidad} accessibilityLabel={`Cantidad: ${quantity}`}>
          {quantity}
        </Text>

        <Pressable
          onPress={() => updateQuantity(productId, quantity + 1)}
          hitSlop={HIT_SLOP}
          style={({ pressed }) => [
            styles.boton,
            styles.botonMas,
            pressed && styles.presionado,
          ]}
          accessibilityRole="button"
          accessibilityLabel={`Agregar una unidad de ${title}`}
        >
          <Text style={styles.signo}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  botonEliminar: {
    width: BOTON,
    height: BOTON,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    marginRight: spacing.sm,
  },
  iconoEliminar: {
    fontSize: typography.fontSize.lg,
    color: colors.textSecondary,
  },
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    padding: spacing.xxs,
  },
  boton: {
    width: BOTON,
    height: BOTON,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
  },
  botonMas: {
    backgroundColor: colors.primaryLight,
  },
  presionado: {
    opacity: 0.6,
  },
  signo: {
    ...typography.h3,
    color: colors.primary,
  },
  cantidad: {
    ...typography.bodyBold,
    color: colors.text,
    minWidth: spacing.xl,
    textAlign: 'center',
  },
});
