import { useNavigation } from '@react-navigation/native';
import { Alert, FlatList, Pressable, StyleSheet, Text, View, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { useState } from 'react';
import CartItem from '../components/CartItem';
import EmptyState from '../components/EmptyState';
import { useCart } from '../context/CartContext';
import { colors } from '../theme/colors';
import { radius, shadow, spacing, touchTarget } from '../theme/spacing';
import { typography } from '../theme/typography';
import { formatPrice, TIPO_CAMBIO_USD_GTQ } from '../utils/formatPrice';

const ICONO_CARRITO = require('../../assets/home/home-ilustracion.png');

// Total en dólares que, al pasar por formatPrice, da exactamente la suma de los
// subtotales que se ven en pantalla. formatPrice convierte a quetzales y redondea
// cada subtotal por separado; si se convirtiera el total de una vez, la suma de las
// filas y el Total podrían diferir en un centavo (T31, prueba CR-06).
function totalComoSeMuestra(items) {
  const totalQuetzales = items.reduce(
    (suma, item) => suma + Math.round(item.price * item.quantity * TIPO_CAMBIO_USD_GTQ * 100) / 100,
    0
  );
  return totalQuetzales / TIPO_CAMBIO_USD_GTQ;
}

// Número de pedido con formato GT-xxxxx. Está fuera del componente porque depende
// de la hora y la regla de pureza no permite llamar Date.now durante el render.
function generarNumeroPedido() {
  return `GT-${Date.now().toString().slice(-5)}`;
}

// T24 (P5): pantalla del carrito con total en tiempo real.
// Lista los productos con CartItem y muestra el resumen con el total.
// El total y la cantidad de artículos vienen de CartContext, así que se
// actualizan solos al cambiar cantidades o eliminar productos.
// T25 (P5): botón "Finalizar compra" con alerta de confirmación.
export default function CartScreen() {
  const navigation = useNavigation();
  const { items, itemCount, clearCart } = useCart();
  const total = totalComoSeMuestra(items);
  const [direccion, setDireccion] = useState('');
  const [numeroTarjeta, setNumeroTarjeta] = useState('');
  const [vencimiento, setVencimiento] = useState('');
  const [titular, setTitular] = useState('');
  const [cvv, setCvv] = useState('');

  const validarTarjeta = () => {
    const tarjetaPrueba = {
      numero: '4827593170641285',
      vencimiento: '08/28',
      titular: 'JUAN LUIS SUCHI',
      cvv: '317',
    };

    return (
      numeroTarjeta.replace(/\s/g, '') === tarjetaPrueba.numero &&
      vencimiento === tarjetaPrueba.vencimiento &&
      titular.trim().toUpperCase() === tarjetaPrueba.titular &&
      cvv === tarjetaPrueba.cvv
    );
  };

  // Al aceptar: se guarda una copia del pedido ANTES de vaciar el carrito,
  // porque clearCart() deja items y total en cero.
  const confirmarCompra = () => {
    const pedido = {
      numero: generarNumeroPedido(),
      items: items.map(({ id, title, price, quantity }) => ({ id, title, price, quantity })),
      total,
      itemCount,
      direccion,
    };
    clearCart();
    setNumeroTarjeta('');
    setVencimiento('');
    setTitular('');
    setCvv('');
    setDireccion('');
    navigation.navigate('Confirmation', { pedido });
  };

  const finalizarCompra = () => {
    if (!direccion.trim()) {
      Alert.alert(
        'Dirección requerida',
        'Ingresa tu dirección de entrega'
      );
      return;
    }
    if (!validarTarjeta()) {
      Alert.alert(
        'Datos incorrectos',
        'Verifica los datos de tu tarjeta'
      );
      return;
    }

    Alert.alert(
      'Finalizar compra',
      `¿Confirmas tu compra de ${itemCount} ${itemCount === 1 ? 'artículo' : 'artículos'
      } por ${formatPrice(total)}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Aceptar', onPress: confirmarCompra },
      ]
    );
  };

  if (items.length === 0) {
    return (
      <EmptyState
        icono={ICONO_CARRITO}
        titulo="Tu carrito está vacío"
        mensaje="Agrega productos desde el catálogo."
      />
    );
  }

  const textoArticulos = `${itemCount} ${itemCount === 1 ? 'artículo' : 'artículos'}`;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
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

            <View style={styles.formulario}>
              <Text style={styles.tituloResumen}>Método de pago</Text>

              <Text style={styles.etiqueta}>Número de tarjeta</Text>
              <TextInput
                style={styles.input}
                placeholder="0000 0000 0000 0000"
                keyboardType="numeric"
                maxLength={19}
                value={numeroTarjeta}
                onChangeText={(texto) => {
                  const limpio = texto.replace(/\D/g, '').slice(0, 16);
                  setNumeroTarjeta(limpio.replace(/(.{4})/g, '$1 ').trim());
                }}
              />

              <View style={styles.filaInputs}>
                <View style={styles.campoPequeno}>
                  <Text style={styles.etiqueta}>Vencimiento</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="MM/AA"
                    keyboardType="numeric"
                    maxLength={5}
                    value={vencimiento}
                    onChangeText={(texto) => {
                      const limpio = texto.replace(/\D/g, '').slice(0, 4);
                      setVencimiento(
                        limpio.length > 2
                          ? `${limpio.slice(0, 2)}/${limpio.slice(2)}`
                          : limpio
                      );
                    }}
                  />
                </View>

                <View style={styles.campoPequeno}>
                  <Text style={styles.etiqueta}>CVV</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="123"
                    keyboardType="numeric"
                    maxLength={3}
                    value={cvv}
                    onChangeText={(texto) =>
                      setCvv(texto.replace(/\D/g, '').slice(0, 3))
                    }
                    secureTextEntry
                  />
                </View>
              </View>

              <Text style={styles.etiqueta}>Titular de la tarjeta</Text>
              <TextInput
                style={styles.input}
                placeholder="Nombre del titular"
                autoCapitalize="characters"
                value={titular}
                onChangeText={setTitular}
              />

              <Text style={styles.textoSimulacion}>
                Pago de prueba. No se realizará ningún cobro.
              </Text>
            </View>

            <View style={styles.formulario}>
              <Text style={styles.tituloResumen}>Dirección de entrega</Text>

              <TextInput
                style={styles.input}
                placeholder="Ingresa tu dirección"
                value={direccion}
                onChangeText={setDireccion}
              />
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
    </KeyboardAvoidingView>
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
  formulario: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginTop: spacing.lg,
    ...shadow.card,
  },
  etiqueta: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    color: colors.text,
    marginBottom: spacing.md,
    backgroundColor: colors.background,
  },
  filaInputs: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  campoPequeno: {
    flex: 1,
  },
  textoSimulacion: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
});
