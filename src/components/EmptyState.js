import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, radius, shadow, touchTarget } from '../theme/spacing';

const ICONO_POR_DEFECTO = require('../../assets/empty/sin-resultados.png');


export default function EmptyState({
  titulo,
  mensaje,
  icono = ICONO_POR_DEFECTO,
  textoBoton,
  alPresionarBoton,
  compacto = false, // true: tarjeta en una fila, para mostrar debajo de la barra de búsqueda
}) {
  const hayBoton = textoBoton && alPresionarBoton;

  if (compacto) {
    return (
      <View style={styles.tarjeta}>
        <Image
          source={icono}
          style={styles.iconoCompacto}
          resizeMode="contain"
          accessibilityElementsHidden
          importantForAccessibility="no"
        />
        <View style={styles.textosCompacto}>
          <Text style={styles.tituloCompacto}>{titulo}</Text>
          {mensaje ? <Text style={styles.mensajeCompacto}>{mensaje}</Text> : null}
        </View>
        {hayBoton ? (
          <Pressable
            onPress={alPresionarBoton}
            style={({ pressed }) => [styles.botonCompacto, pressed && styles.botonPresionado]}
            hitSlop={spacing.sm}
            accessibilityRole="button"
          >
            <Text style={styles.textoBotonCompacto}>{textoBoton}</Text>
          </Pressable>
        ) : null}
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.contenedor}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Image
        source={icono}
        style={styles.icono}
        resizeMode="contain"
        accessibilityElementsHidden
        importantForAccessibility="no"
      />

      <Text style={styles.titulo}>{titulo}</Text>
      {mensaje ? <Text style={styles.mensaje}>{mensaje}</Text> : null}

      {hayBoton ? (
        <Pressable
          onPress={alPresionarBoton}
          style={({ pressed }) => [styles.boton, pressed && styles.botonPresionado]}
          accessibilityRole="button"
        >
          <Text style={styles.textoBoton}>{textoBoton}</Text>
        </Pressable>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  contenedor: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  icono: {
    width: 140,
    height: 140,
    marginBottom: spacing.md,
  },
  titulo: {
    ...typography.h2,
    color: colors.primary,
    textAlign: 'center',
  },
  mensaje: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  boton: {
    alignSelf: 'stretch',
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

  // Versión compacta
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.sm,
    ...shadow.card,
  },
  iconoCompacto: {
    width: 48,
    height: 48,
  },
  textosCompacto: {
    flex: 1,
    marginHorizontal: spacing.sm,
  },
  tituloCompacto: {
    ...typography.bodyBold,
    color: colors.primary,
  },
  mensajeCompacto: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  botonCompacto: {
    backgroundColor: colors.accent,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  textoBotonCompacto: {
    ...typography.bodyBold,
    color: colors.onAccent,
  },
});
