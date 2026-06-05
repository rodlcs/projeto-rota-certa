import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useAppContext } from '../context/AppContext';
import { places } from '../data/places';
import { darkTheme, lightTheme } from '../theme/palette';
import PlaceCard from '../components/PlaceCard';

export default function PlacesScreen({ navigation }) {
  const { darkMode, isFavorite } = useAppContext();
  const colors = darkMode ? darkTheme : lightTheme;

  const orderedPlaces = useMemo(() => {
    return [...places].sort((a, b) => Number(isFavorite(b.id)) - Number(isFavorite(a.id)));
  }, [isFavorite]);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}> 
      <FlatList
        data={orderedPlaces}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        windowSize={7}
        ListHeaderComponent={
          <View style={styles.headerContainer}>
            <Text style={[styles.title, { color: colors.text }]}>Lista de lugares</Text>
            <Text style={[styles.subtitle, { color: colors.textMuted }]}>
              FlatList com renderização otimizada, destaque de favoritos e navegação para detalhes.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <PlaceCard
            item={item}
            favorite={isFavorite(item.id)}
            colors={colors}
            onPress={() => navigation.getParent()?.navigate('Details', { placeId: item.id })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 18,
    paddingBottom: 32,
  },
  headerContainer: {
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 21,
  },
});
