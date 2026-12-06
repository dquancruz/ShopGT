import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import TiendaStack from './TiendaStack';
import CarritoStack from './CarritoStack';
import { useCart } from '../context/CartContext';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

const Tab = createBottomTabNavigator();

// Ícono de texto para cada tab (el proyecto no usa una librería de íconos).
// El badge de React Navigation se dibuja junto al ícono, por eso los íconos deben verse.
const iconoTab = (emoji) =>
  function IconoTab({ focused }) {
    return (
      <Text style={{ fontSize: typography.fontSize.lg, opacity: focused ? 1 : 0.6 }}>{emoji}</Text>
    );
  };

// Navegación principal: dos tabs, cada uno con su propio stack.
// Los stacks ya muestran su propio encabezado, por eso el del tab se oculta.
// T26 (P5): el tab Carrito muestra un badge con la cantidad de artículos.
export default function AppNavigator() {
  const { itemCount } = useCart();

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarActiveBackgroundColor: colors.primaryLight,
        }}
      >
        <Tab.Screen
          name="Tienda"
          component={TiendaStack}
          options={{ tabBarIcon: iconoTab('🏬') }}
        />
        <Tab.Screen
          name="Carrito"
          component={CarritoStack}
          options={{
            tabBarIcon: iconoTab('🛒'),
            // undefined oculta el badge cuando el carrito está vacío.
            tabBarBadge: itemCount > 0 ? itemCount : undefined,
            tabBarBadgeStyle: {
              backgroundColor: colors.accent,
              color: colors.onAccent,
              fontWeight: typography.fontWeight.bold,
            },
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
