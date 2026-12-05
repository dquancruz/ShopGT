import { useNavigation } from '@react-navigation/native';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';
import { colors } from '../theme/colors';
import { radius, shadow, spacing, touchTarget } from '../theme/spacing';
import { typography } from '../theme/typography';
import { formatPrice } from '../utils/formatPrice';

// T24 (P5): pantalla del carrito con total en tiempo real.
// Lista los productos con CartItem y muestra el resumen con el total.
// El total y la cantidad de artículos vienen de CartContext, así que se
// actualizan solos al cambiar cantidades o eliminar productos.
// T25 (P5): botón "Finalizar compra" con alerta de confirmación.
export default function CartScreen() {
  const navigation = useNavigation();
  const { items, total, itemCount, clearCart } = useCart();

  // Al aceptar: se guarda una copia del pedido ANTES de vaciar el carrito,
  // porque clearCart() deja items y total en cero.
  const confirmarCompra = () => {
    const pedido = {
      numero: `GT-${Date.now().toString().slice(-5)}`,
      items: items.map(({ id, title, price, quantity }) => ({ id, title, price, quantity })),
      total,
      itemCount,
    };
    clearCart();
    navigation.navigate('Confirmation', { pedido });
  };

  const finalizarCompra = () => {
    Alert.alert(
      'Finalizar compra',
      `¿Confirmas tu compra de ${itemCount} ${itemCount === 1 ? 'artículo' : 'artículos'} por ${formatPrice(total)}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Aceptar', onPress: confirmarCompra },
      ]
    );
  };

  if (items.length === 0) {
    // TODO: cambiar por <EmptyState /> cuando exista (T17, #17).
    return (
      <View style={styles.vacio}>
        <Text style={styles.iconoVacio}>🛒</Text>
        <Text style={styles.tituloVacio}>Tu carrito está vacío</Text>
        <Text style={styles.textoVacio}>Agrega productos desde el catálogo.</Text>
      </View>
    );
  }

  const textoArticulos = `${itemCount} ${itemCount === 1 ? 'artículo' : 'artículos'}`;

  return (
    <FlatList
      style={styles.pantalla}
      contentContainerStyle={styles.contenido}
      data={items}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <CartItem item={item} />}
      ListHeaderComponent={<Text style={styles.contador}>{textoArticulos}</Text>}
      ListFooterComponent={
        <View>
          <View style={styles.resumen}>
            <Text style={styles.tituloResumen}>Resumen del pedido</Text>

            <View style={styles.fila}>
              <Text style={styles.etiqueta}>Subtotal ({textoArticulos})</Text>
              <Text style={styles.valor}>{formatPrice(total)}</Text>
            </View>

            <View style={styles.separador} />

            <View style={styles.fila}>
              <Text style={styles.etiquetaTotal}>Total</Text>
              <Text style={styles.total}>{formatPrice(total)}</Text>
            </View>
          </View>

          <Pressable
            onPress={finalizarCompra}
            style={({ pressed }) => [styles.botonFinalizar, pressed && styles.botonPresionado]}
            accessibilityRole="button"
          >
            <Text style={styles.textoBoton}>Finalizar compra →</Text>
          </Pressable>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contenido: {
    padding: spacing.lg,
  },
  contador: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  resumen: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginTop: spacing.sm,
    ...shadow.card,
  },
  tituloResumen: {
    ...typography.h3,
    color: colors.primary,
    marginBottom: spacing.md,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  etiqueta: {
    ...typography.body,
    color: colors.textSecondary,
    flexShrink: 1,
  },
  valor: {
    ...typography.bodyBold,
    color: colors.text,
  },
  separador: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  etiquetaTotal: {
    ...typography.h3,
    color: colors.primary,
  },
  total: {
    ...typography.price,
    color: colors.primary,
  },
  botonFinalizar: {
    minHeight: touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    marginTop: spacing.lg,
    ...shadow.button,
  },
  botonPresionado: {
    backgroundColor: colors.accentPressed,
  },
  textoBoton: {
    ...typography.button,
    color: colors.onAccent,
  },
  vacio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    backgroundColor: colors.background,
  },
  iconoVacio: {
    fontSize: typography.fontSize.display * 2,
    marginBottom: spacing.md,
  },
  tituloVacio: {
    ...typography.h2,
    color: colors.primary,
    textAlign: 'center',
  },
  textoVacio: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
