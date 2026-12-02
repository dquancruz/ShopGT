
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { searchProducts } from '../api/dummyjson';

import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, radius, shadow, touchTarget } from '../theme/spacing';

export const ESPERA_BUSQUEDA_MS = 400;

// Props:
//   onResults(productos, texto): resultados de la búsqueda; ([], '') al borrar el texto
//   onLoadingChange(buscando):   true mientras busca
//   onError(mensaje):            mensaje si falla; null si ya no hay error
//   reintentos:                  súbelo (+1) para repetir la última búsqueda
export default function SearchBar({
  onResults,
  onLoadingChange,
  onError,
  reintentos = 0,
  placeholder = 'Buscar productos...',
}) {
  const [texto, setTexto] = useState('');
  const consulta = texto.trim();

  // Ref para que el efecto no se reinicie si la pantalla pasa funciones nuevas en cada render
  const callbacks = useRef({ onResults, onLoadingChange, onError });
  callbacks.current = { onResults, onLoadingChange, onError };

  useEffect(() => {
    const { onResults: avisarResultados, onLoadingChange: avisarCarga, onError: avisarError } =
      callbacks.current;

    if (!consulta) {
      avisarCarga?.(false);
      avisarError?.(null);
      avisarResultados?.([], '');
      return undefined;
    }

    let cancelada = false;
    avisarCarga?.(true);

    // Cada tecla cancela el temporizador anterior: solo se busca al dejar de escribir
    const temporizador = setTimeout(async () => {
      try {
        const productos = await searchProducts(consulta);
        if (!cancelada) {
          avisarError?.(null);
          avisarResultados?.(productos, consulta);
        }
      } catch (err) {
        if (!cancelada) avisarError?.(err.message || 'No se pudo completar la búsqueda.');
      } finally {
        if (!cancelada) avisarCarga?.(false);
      }
    }, ESPERA_BUSQUEDA_MS);

    return () => {
      cancelada = true;
      clearTimeout(temporizador);
    };
  }, [consulta, reintentos]);

  const hayTexto = texto.length > 0;

  return (
    <View style={styles.barra}>
      <View style={styles.lupa} accessibilityElementsHidden importantForAccessibility="no">
        <View style={styles.lupaCirculo} />
        <View style={styles.lupaMango} />
      </View>

      <TextInput
        style={styles.campo}
        value={texto}
        onChangeText={setTexto}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        accessibilityLabel="Buscar productos"
      />

      {hayTexto && (
        <Pressable
          onPress={() => setTexto('')}
          style={({ pressed }) => [styles.botonBorrar, pressed && styles.botonPresionado]}
          hitSlop={spacing.sm}
          accessibilityRole="button"
          accessibilityLabel="Borrar búsqueda"
        >
          <Text style={styles.textoBorrar}>✕</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  barra: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: touchTarget + spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingLeft: spacing.md,
    paddingRight: spacing.xs,
    ...shadow.card,
  },

  // Lupa
  lupa: {
    width: 20,
    height: 20,
    marginRight: spacing.sm,
  },
  lupaCirculo: {
    width: 15,
    height: 15,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.textSecondary,
  },
  lupaMango: {
    position: 'absolute',
    width: 7,
    height: 2,
    borderRadius: 1,
    backgroundColor: colors.textSecondary,
    right: 0,
    bottom: 3,
    transform: [{ rotate: '45deg' }],
  },

  campo: {
    flex: 1,
    ...typography.body,
    color: colors.text,
    paddingVertical: spacing.sm,
  },

  // Botón ✕
  botonBorrar: {
    width: touchTarget,
    height: touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botonPresionado: {
    opacity: 0.6,
  },
  textoBorrar: {
    ...typography.bodyBold,
    color: colors.textSecondary,
  },
});
