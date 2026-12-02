import { View, Text } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, radius, shadow } from '../theme/spacing';

// TODO T19 (P4): cargar y mostrar el producto recibido por id
export default function ProductDetailScreen(idProducto) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Detalle del producto</Text>
      

    </View>
  );
}

const estilos = StyleSheet.create({
    pantalla: { flex: 1, backgroundColor: colors.background },
  nombre: { fontSize: 22, fontWeight: '700', color: colors.text, padding: 16 },
});