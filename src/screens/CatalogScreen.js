import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

import { getProducts } from '../api/dummyjson';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { useCart } from '../context/CartContext';

import { colors } from '../theme/colors';
import { spacing, radius } from '../theme/spacing';
import { typography } from '../theme/typography';

// TODO T13 (P2): lista de productos con FlatList
// Carga de productos desde la API y se muestra un Loader mientras carga
// Manejo de errores con ErrorMessage y botón de reintento por si da error.
export default function CatalogScreen() {
  const navigation = useNavigation();
  const abrirDetalle = (producto) => {
    navigation.navigate('ProductDetail', { id: producto.id });
  };
  const { addToCart } = useCart();
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarProductos = async () => {
    try {
      setCargando(true);
      setError(null);

      const datos = await getProducts();
      setProductos(datos);
    } catch (err) {
      setError(err.message || 'No se pudieron cargar los productos');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  if (cargando) {
    return <Loader />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={cargarProductos}
      />
    );
  }

  return (
    <View style={estilos.contenedor}>
      <View style={estilos.encabezado}>
        <Text style={estilos.titulo}>Catálogo</Text>
        <Text style={estilos.subtitulo}>
          Encuentra tus productos favoritos
        </Text>
      </View>

      <View style={estilos.informacion}>
        <Text style={estilos.textoProductos}>
          Productos disponibles
        </Text>

        <View style={estilos.contador}>
          <Text style={estilos.numeroProductos}>
            {productos.length}
          </Text>
        </View>
      </View>

      <FlatList
        data={productos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            producto={item}
            alAgregarAlCarrito={addToCart}
            alPresionar={abrirDetalle}
          />
        )}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={estilos.lista}
        columnWrapperStyle={estilos.fila}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colors.background,
  },

  encabezado: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },

  titulo: {
    ...typography.h1,
    color: colors.onPrimary,
  },

  subtitulo: {
    ...typography.body,
    color: colors.onPrimary,
    marginTop: spacing.xs,
  },

  informacion: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },

  textoProductos: {
    ...typography.h3,
    color: colors.primary,
  },

  contador: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },

  numeroProductos: {
    ...typography.small,
    color: colors.primary,
  },

  lista: {
    paddingHorizontal: spacing.sm,
    paddingBottom: spacing.lg,
  },

  fila: {
    justifyContent: 'space-between',
  },
});

