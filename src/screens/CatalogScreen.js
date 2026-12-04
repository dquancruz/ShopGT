import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Pressable, StatusBar, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getProducts } from '../api/dummyjson';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import SearchBar from '../components/SearchBar';
import CategoryList from '../components/CategoryList';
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

  // Búsqueda (la hace SearchBar; aquí solo se reciben los resultados)
  const [consulta, setConsulta] = useState('');
  const [resultados, setResultados] = useState([]);
  const [buscando, setBuscando] = useState(false);
  const [errorBusqueda, setErrorBusqueda] = useState(null);
  const [reintentos, setReintentos] = useState(0);

  const hayBusqueda = consulta !== '' || buscando || errorBusqueda !== null;

  const recibirResultados = (datos, texto) => {
    setResultados(datos);
    setConsulta(texto);
  };

  // Categoría (la carga CategoryList; aquí solo se reciben los productos)
  const [categoria, setCategoria] = useState(null);
  const [productosCategoria, setProductosCategoria] = useState([]);
  const [cargandoCategoria, setCargandoCategoria] = useState(false);
  const [errorCategoria, setErrorCategoria] = useState(null);
  const [reintentosCategoria, setReintentosCategoria] = useState(0);

  // Al cambiar la key, SearchBar y CategoryList se reinician (texto vacío y "Todas")
  const [reinicio, setReinicio] = useState(0);
  const limpiarFiltros = () => setReinicio((n) => n + 1);

  const hayCategoria = categoria !== null || cargandoCategoria || errorCategoria !== null;

  const recibirCategoria = (datos, slug) => {
    setProductosCategoria(datos);
    setCategoria(slug);
  };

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

  // Búsqueda + categoría: se muestran los resultados de la búsqueda que son de esa categoría
  let listaVisible = productos;
  let cargandoLista = false;
  let errorLista = null;
  let reintentarLista = null;

  if (hayBusqueda) {
    listaVisible = categoria
      ? resultados.filter((producto) => producto.category === categoria)
      : resultados;
    cargandoLista = buscando;
    errorLista = errorBusqueda;
    reintentarLista = () => setReintentos((n) => n + 1);
  } else if (hayCategoria) {
    listaVisible = productosCategoria;
    cargandoLista = cargandoCategoria;
    errorLista = errorCategoria;
    reintentarLista = () => setReintentosCategoria((n) => n + 1);
  }

  const filtrando = hayBusqueda || hayCategoria;
  const sinResultados = filtrando && !cargandoLista && !errorLista && listaVisible.length === 0;

  let mensajeVacio = 'Prueba con otra categoría';
  if (hayBusqueda && categoria) {
    mensajeVacio = 'Prueba con otro nombre o categoría';
  } else if (hayBusqueda) {
    mensajeVacio = 'Intenta con otro nombre';
  }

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
    <SafeAreaView style={estilos.areaSegura} edges={['top']}>
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />

      <View style={estilos.contenedor}>
        <View style={estilos.encabezadoSuperior}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={estilos.botonAtras}
          >
            <Text style={estilos.iconoAtras}>‹</Text>
          </Pressable>

          <Text style={estilos.titulo}>Catálogo</Text>
        </View>

        <View style={estilos.busqueda}>
          <SearchBar
            key={`busqueda-${reinicio}`}
            onResults={recibirResultados}
            onLoadingChange={setBuscando}
            onError={setErrorBusqueda}
            reintentos={reintentos}
          />
        </View>

        {sinResultados ? (
          <View style={estilos.sinResultados}>
            <EmptyState
              compacto
              titulo="No encontramos productos"
              mensaje={mensajeVacio}
              textoBoton="Limpiar"
              alPresionarBoton={limpiarFiltros}
            />
          </View>
        ) : null}

        <View style={estilos.categorias}>
          <CategoryList
            key={`categorias-${reinicio}`}
            onResults={recibirCategoria}
            onLoadingChange={setCargandoCategoria}
            onError={setErrorCategoria}
            reintentos={reintentosCategoria}
          />
        </View>

        <View style={estilos.informacion}>
          <Text style={estilos.textoProductos}>
            {filtrando ? 'Resultados' : 'Encuentra tu próximo favorito'}
          </Text>

          {cargandoLista ? (
            <ActivityIndicator size="small" color={colors.primary} />
          ) : (
            <View style={estilos.contador}>
              <Text style={estilos.numeroProductos}>
                {listaVisible.length} productos
              </Text>
            </View>
          )}
        </View>

        {errorLista && !cargandoLista ? (
          <ErrorMessage
            message={errorLista}
            onRetry={reintentarLista}
          />
        ) : sinResultados ? null : (
          <FlatList
            data={listaVisible}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <ProductCard
                producto={item}
                alAgregarAlCarrito={addToCart}
                alPresionar={abrirDetalle}
              />
            )}
            numColumns={2}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={estilos.lista}
            columnWrapperStyle={estilos.fila}
          />
        )}
      </View>
    </SafeAreaView>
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

  busqueda: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },

  categorias: {
    paddingTop: spacing.md,
  },

  sinResultados: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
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
    ...typography.h4,
    color: colors.primary,
    fontWeight: 'bold',
    marginRight: spacing.sm,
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

  areaSegura: {
    flex: 1,
    backgroundColor: colors.primary,
  },

  contenedor: {
    flex: 1,
    backgroundColor: colors.background,
  },

  encabezadoSuperior: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    height: 70,
  },

  botonAtras: {
    width: 36,
    height: 44,
    justifyContent: 'center',
    marginRight: spacing.sm,
  },

  iconoAtras: {
    fontSize: 36,
    color: colors.onPrimary,
    lineHeight: 40,
  },

  titulo: {
    ...typography.h3,
    color: colors.onPrimary,
  },
});

