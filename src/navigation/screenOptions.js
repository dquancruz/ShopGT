import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

// Encabezado navy compartido por los stacks de Tienda y Carrito (ver docs/tema.md).
export const stackScreenOptions = {
  headerStyle: { backgroundColor: colors.primary },
  headerTintColor: colors.onPrimary,
  headerTitleStyle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.fontWeight.semibold,
  },
  contentStyle: { backgroundColor: colors.background },
};
