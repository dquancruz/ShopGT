import { View, Text, StyleSheet} from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, radius, shadow } from '../theme/spacing';

// TODO T19 (P4): cargar y mostrar el producto recibido por id
export default function ProductDetailScreen({ route }) {
  const { id } = route.params;

  return (
    <View style={estilos.pantalla}>
      <Text style={estilos.nombre}>Detalle del producto</Text>
      <Text>ID del producto: {id}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
    pantalla: { flex: 1, backgroundColor: colors.background },
  nombre: { fontSize: 22, fontWeight: '700', color: colors.text, padding: 16 },
});