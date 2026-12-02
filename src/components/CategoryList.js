import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { getCategories, getProductsByCategory } from '../api/dummyjson';

import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, radius } from '../theme/spacing';

// La API da los nombres en inglés; si llega una categoría nueva se muestra su nombre original
const NOMBRES = {
  beauty: 'Belleza',
  fragrances: 'Fragancias',
  furniture: 'Muebles',
  groceries: 'Supermercado',
  'home-decoration': 'Hogar',
  'kitchen-accessories': 'Cocina',
  laptops: 'Laptops',
  'mens-shirts': 'Camisas hombre',
  'mens-shoes': 'Zapatos hombre',
  'mens-watches': 'Relojes hombre',
  'mobile-accessories': 'Accesorios celular',
  motorcycle: 'Motos',
  'skin-care': 'Cuidado de la piel',
  smartphones: 'Celulares',
  'sports-accessories': 'Deportes',
  sunglasses: 'Lentes de sol',
  tablets: 'Tablets',
  tops: 'Blusas',
  vehicle: 'Vehículos',
  'womens-bags': 'Bolsas',
  'womens-dresses': 'Vestidos',
  'womens-jewellery': 'Joyería',
  'womens-shoes': 'Zapatos mujer',
  'womens-watches': 'Relojes mujer',
};

// Props:
//   onResults(productos, slug):  productos de la categoría; ([], null) al tocar "Todas"
//   onLoadingChange(cargando):   true mientras carga los productos
//   onError(mensaje):            mensaje si falla; null si ya no hay error
//   reintentos:                  súbelo (+1) para repetir la última carga
export default function CategoryList({ onResults, onLoadingChange, onError, reintentos = 0 }) {
  const [categorias, setCategorias] = useState([]);
  const [errorCategorias, setErrorCategorias] = useState(null);
  const [intentoCategorias, setIntentoCategorias] = useState(0);
  const [seleccionada, setSeleccionada] = useState(null); // null = Todas

  const callbacks = useRef({ onResults, onLoadingChange, onError });
  callbacks.current = { onResults, onLoadingChange, onError };

  useEffect(() => {
    let cancelada = false;
    setErrorCategorias(null);

    getCategories()
      .then((datos) => {
        if (!cancelada) setCategorias(datos);
      })
      .catch((err) => {
        if (!cancelada) setErrorCategorias(err.message || 'No se pudieron cargar las categorías.');
      });

    return () => {
      cancelada = true;
    };
  }, [intentoCategorias]);

  useEffect(() => {
    const { onResults: avisarResultados, onLoadingChange: avisarCarga, onError: avisarError } =
      callbacks.current;

    if (!seleccionada) {
      avisarCarga?.(false);
      avisarError?.(null);
      avisarResultados?.([], null);
      return undefined;
    }

    let cancelada = false;
    avisarCarga?.(true);

    getProductsByCategory(seleccionada)
      .then((productos) => {
        if (!cancelada) {
          avisarError?.(null);
          avisarResultados?.(productos, seleccionada);
        }
      })
      .catch((err) => {
        if (!cancelada) avisarError?.(err.message || 'No se pudieron cargar los productos.');
      })
      .finally(() => {
        if (!cancelada) avisarCarga?.(false);
      });

    return () => {
      cancelada = true;
    };
  }, [seleccionada, reintentos]);

  if (errorCategorias) {
    return (
      <View style={styles.error}>
        <Text style={styles.textoError}>{errorCategorias}</Text>
        <Pressable
          onPress={() => setIntentoCategorias((n) => n + 1)}
          hitSlop={spacing.sm}
          accessibilityRole="button"
        >
          <Text style={styles.reintentar}>Reintentar</Text>
        </Pressable>
      </View>
    );
  }

  const opciones = [
    { slug: null, nombre: 'Todas' },
    ...categorias.map((c) => ({ slug: c.slug, nombre: NOMBRES[c.slug] || c.name })),
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.lista}
    >
      {opciones.map((opcion) => {
        const activa = opcion.slug === seleccionada;
        return (
          <Pressable
            key={opcion.slug ?? 'todas'}
            onPress={() => setSeleccionada(opcion.slug)}
            style={({ pressed }) => [
              styles.chip,
              activa && styles.chipActivo,
              pressed && styles.chipPresionado,
            ]}
            accessibilityRole="button"
            accessibilityState={{ selected: activa }}
          >
            <Text style={[styles.textoChip, activa && styles.textoChipActivo]}>
              {opcion.nombre}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  lista: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },

  chip: {
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md + spacing.xs,
    paddingVertical: spacing.sm + spacing.xs,
  },
  chipActivo: {
    backgroundColor: colors.primary,
  },
  chipPresionado: {
    opacity: 0.8,
  },
  textoChip: {
    ...typography.body,
    color: colors.textSecondary,
  },
  textoChipActivo: {
    ...typography.bodyBold,
    color: colors.onPrimary,
  },

  error: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
  },
  textoError: {
    ...typography.caption,
    color: colors.error,
    flex: 1,
    marginRight: spacing.sm,
  },
  reintentar: {
    ...typography.bodyBold,
    color: colors.primary,
  },
});
