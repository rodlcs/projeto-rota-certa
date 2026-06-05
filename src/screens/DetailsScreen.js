import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { places } from '../data/places';
import { useCurrentLocation } from '../hooks/useCurrentLocation';
import { darkTheme, lightTheme } from '../theme/palette';
import { formatDistance, haversineDistance } from '../utils/location';

export default function DetailsScreen({ route }) {
  const { placeId } = route.params;
  const { darkMode, toggleFavorite, isFavorite } = useAppContext();
  const { location } = useCurrentLocation(true);
  const colors = darkMode ? darkTheme : lightTheme;

  const place = places.find((item) => item.id === placeId);
  const favorite = isFavorite(placeId);

  const distance = useMemo(() => {
    if (!place || !location) {
      return null;
    }

    return haversineDistance(
      location.latitude,
      location.longitude,
      place.latitude,
      place.longitude
    );
  }, [location, place]);

  if (!place) {
    return (
      <View style={[styles.emptyState, { backgroundColor: colors.background }]}> 
        <Text style={[styles.emptyText, { color: colors.text }]}>Local não encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.hero, { backgroundColor: colors.card, borderColor: colors.border }]}> 
        <View style={[styles.iconHero, { backgroundColor: `${colors.primary}15` }]}>
          <Ionicons name={place.icon} size={34} color={colors.primary} />
        </View>

        <Text style={[styles.title, { color: colors.text }]}>{place.title}</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          {place.category} • {place.city}
        </Text>

        <View style={styles.rowWrap}>
          <View style={[styles.infoBadge, { backgroundColor: `${colors.accent}18` }]}>
            <Ionicons name="star" size={16} color={colors.accent} />
            <Text style={[styles.infoBadgeText, { color: colors.text }]}>{place.rating}</Text>
          </View>

          <View style={[styles.infoBadge, { backgroundColor: `${colors.secondary}16` }]}>
            <Ionicons name="time-outline" size={16} color={colors.secondary} />
            <Text style={[styles.infoBadgeText, { color: colors.text }]}>{place.duration}</Text>
          </View>

          {distance !== null && (
            <View style={[styles.infoBadge, { backgroundColor: `${colors.primary}15` }]}>
              <Ionicons name="navigate-outline" size={16} color={colors.primary} />
              <Text style={[styles.infoBadgeText, { color: colors.text }]}>{formatDistance(distance)}</Text>
            </View>
          )}
        </View>
      </View>

      <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.border }]}> 
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Descrição</Text>
        <Text style={[styles.bodyText, { color: colors.textMuted }]}>{place.description}</Text>
      </View>

      <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.border }]}> 
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Dica de visita</Text>
        <Text style={[styles.bodyText, { color: colors.textMuted }]}>{place.tips}</Text>
      </View>

      <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.border }]}> 
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Coordenadas do local</Text>
        <Text style={[styles.bodyText, { color: colors.textMuted }]}>Latitude: {place.latitude}</Text>
        <Text style={[styles.bodyText, { color: colors.textMuted }]}>Longitude: {place.longitude}</Text>
      </View>

      <Pressable
        onPress={() => toggleFavorite(placeId)}
        style={[
          styles.favoriteButton,
          { backgroundColor: favorite ? colors.danger : colors.primary },
        ]}
      >
        <Ionicons name={favorite ? 'heart' : 'heart-outline'} size={20} color="#FFFFFF" />
        <Text style={styles.favoriteButtonText}>
          {favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 18,
    paddingBottom: 36,
    gap: 16,
  },
  hero: {
    borderRadius: 26,
    borderWidth: 1,
    padding: 20,
  },
  iconHero: {
    width: 70,
    height: 70,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 15,
  },
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 18,
  },
  infoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  infoBadgeText: {
    fontWeight: '700',
    fontSize: 13,
  },
  sectionCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 10,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 22,
  },
  favoriteButton: {
    marginTop: 4,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  favoriteButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 15,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '700',
  },
});
