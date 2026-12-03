
import { View, Text, FlatList, Image } from 'react-native';
import { useCart } from '../context/CartContext';

// TODO T24 (P5): pantalla del carrito con total en tiempo real
export default function CartScreen() {
  const { items } = useCart();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Carrito</Text>

      {items.length === 0 ? (
        <Text>Tu carrito está vacío</Text>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={{ padding: 10, alignItems: 'center' }}>
              <Image
                source={{ uri: item.thumbnail }}
                style={{ width: 100, height: 100 }}
                resizeMode="contain"
              />

              <Text>{item.title}</Text>
              <Text>Precio: Q{item.price}</Text>
              <Text>Cantidad: {item.quantity}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}
