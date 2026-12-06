import { useNavigation, useRoute } from '@react-navigation/native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { radius, shadow, spacing, touchTarget } from '../theme/spacing';
import { typography } from '../theme/typography';
import { formatPrice } from '../utils/formatPrice';

// T25 (P5): pantalla de confirmación de la compra.
// Recibe por la navegación el resumen del pedido que arma CartScreen antes de vaciar el carrito:
//   navigation.navigate('Confirmation', { pedido: { numero, items, total, itemCount } })
// Los precios llegan en dólares, como vienen de la API, y se muestran con formatPrice.
// pedido.total ya viene calculado por CartScreen para coincidir con la suma de las filas.
export default function ConfirmationScreen() {
  const navigation = useNavigation();
  const { pedido } = useRoute().params ?? {};

  // Vuelve al inicio del stack del carrito y abre el tab Tienda.
  const volverALaTienda = () => {
    navigation.popToTop();
    navigation.navigate('Tienda', { screen: 'Home' });
  };

  if (!pedido) {
    return (
      <View style={styles.sinPedido}>
        <Text style={styles.mensaje}>No hay un pedido para mostrar.</Text>
        <Pressable
          onPress={volverALaTienda}
          style={({ pressed }) => [styles.boton, pressed && styles.botonPresionado]}
          accessibilityRole="button"
        >
          <Text style={styles.textoBoton}>Volver a la tienda</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.pantalla} contentContainerStyle={styles.contenido}>
      <View style={styles.circulo}>
        <Text style={styles.check}>✓</Text>
      </View>

      <Text style={styles.titulo}>¡Compra realizada!</Text>
      <Text style={styles.mensaje}>
        Gracias por elegir ShopGT.{'\n'}Ya estamos preparando tu pedido.
      </Text>

      <View style={styles.tarjeta}>
        <View style={styles.fila}>
          <Text style={styles.numeroPedido}>Pedido #{pedido.numero}</Text>
          <Text style={styles.estado}>Confirmado</Text>
        </View>

        <View style={styles.separador} />

        {pedido.items.map((item) => (
          <View key={item.id} style={[styles.fila, styles.filaArticulo]}>
            <Text style={styles.articulo} numberOfLines={2}>
              {item.quantity} × {item.title}
            </Text>
            <Text style={styles.valor}>{formatPrice(item.price * item.quantity)}</Text>
          </View>
        ))}

        <View style={styles.separador} />

        <View style={styles.fila}>
          <Text style={styles.etiquetaTotal}>Total pagado</Text>
          <Text style={styles.total}>{formatPrice(pedido.total)}</Text>
        </View>
      </View>

      <Pressable
        onPress={volverALaTienda}
        style={({ pressed }) => [styles.boton, pressed && styles.botonPresionado]}
        accessibilityRole="button"
      >
        <Text style={styles.textoBoton}>Volver a la tienda</Text>
      </Pressable>
    </ScrollView>
  );
}

const CIRCULO = 96;

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contenido: {
    padding: spacing.lg,
    alignItems: 'stretch',
  },
  sinPedido: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    backgroundColor: colors.background,
  },
  circulo: {
    width: CIRCULO,
    height: CIRCULO,
    borderRadius: radius.pill,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: spacing.md,
  },
  check: {
    fontSize: typography.fontSize.display * 1.5,
    color: colors.onPrimary,
  },
  titulo: {
    ...typography.display,
    color: colors.primary,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
  mensaje: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  tarjeta: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginTop: spacing.lg,
    ...shadow.card,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  filaArticulo: {
    marginBottom: spacing.sm,
  },
  numeroPedido: {
    ...typography.h3,
    color: colors.primary,
  },
  estado: {
    ...typography.small,
    color: colors.successText,
    backgroundColor: colors.background,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    overflow: 'hidden',
  },
  separador: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  articulo: {
    ...typography.body,
    color: colors.text,
    flex: 1,
    marginRight: spacing.sm,
  },
  valor: {
    ...typography.bodyBold,
    color: colors.text,
  },
  etiquetaTotal: {
    ...typography.h3,
    color: colors.primary,
  },
  total: {
    ...typography.price,
    color: colors.primary,
  },
  boton: {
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
});
