import React, { useState } from 'react';
import { View, Image, FlatList, StyleSheet, useWindowDimensions } from 'react-native';
import { colors } from '../theme/colors';

export default function ImageGallery({ images = [], height = 300 }) {
  const { width } = useWindowDimensions();
  const [indice, setIndice] = useState(0);

  if (!images.length) return null;

  const alTerminarDeDeslizar = (e) => {
    const nuevo = Math.round(e.nativeEvent.contentOffset.x / width);
    setIndice(nuevo);
  };

  return (
    <View>
      <FlatList
        data={images}
        keyExtractor={(item, i) => `${item}-${i}`}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={alTerminarDeDeslizar}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item }}
            style={{ width, height, backgroundColor: colors.background }}
            resizeMode="contain"
          />
        )}
      />

      <View style={estilos.puntos}>
        {images.map((_, i) => (
          <View
            key={i}
            style={[estilos.punto, i === indice && estilos.puntoActivo]}
          />
        ))}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  puntos: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 8,
  },
  punto: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
    backgroundColor: '#C8CDD6',
  },
  puntoActivo: {
    backgroundColor: colors.primary,
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});