import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { places } from '../data/places';
import { useCurrentLocation } from '../hooks/useCurrentLocation';
import { darkTheme, lightTheme } from '../theme/palette';
import StatCard from '../components/StatCard';

export default function HomeScreen({ navigation }) {
  const { favorites, darkMode } = useAppContext();
  const { location, loading, errorMsg, requestLocation } = useCurrentLocation(true);
  const colors = darkMode ? darkTheme : lightTheme;

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.heroCard, { backgroundColor: colors.primary }]}>
        <Text style={styles.heroEyebrow}>Rota Certa</Text>
        <Text style={styles.heroTitle}>Seu guia urbano para explorar a cidade com mais praticidade.</Text>
        <Text style={styles.heroText}>
          Descubra lugares, veja detalhes rápidos e acompanhe sua localização atual para planejar o próximo passeio.
        </Text>

        <View style={styles.heroButtons}>
          <Pressable
            style={[styles.primaryButton, { backgroundColor: '#FFFFFF' }]}
            onPress={() => navigation.navigate('PlacesTab')}
          >
            <Ionicons name="compass-outline" size={18} color={colors.primary} />
            <Text style={[styles.primaryButtonText, { color: colors.primary }]}>Explorar lugares</Text>
          </Pressable>

          <Pressable
            style={[styles.secondaryButton, { borderColor: '#FFFFFF55' }]}
            onPress={requestLocation}
          >
            <Ionicons name="locate-outline" size={18} color="#FFFFFF" />
            <Text style={styles.secondaryButtonText}>Atualizar GPS</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.statsGrid}>
        <StatCard
          icon="map-outline"
          title="Locais cadastrados"
          value={String(places.length)}
          subtitle="Lista com 10 opções para demonstrar a FlatList"
          colors={colors}
        />
        <StatCard
          icon="heart-outline"
          title="Favoritos"
          value={String(favorites.length)}
          subtitle="Seus itens marcados ficam destacados na lista"
          colors={colors}
        />
      </View>

      <View style={[styles.locationCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.locationHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Localização atual</Text>
          <Ionicons name="navigate-circle-outline" size={26} color={colors.primary} />
        </View>

        {loading ? (
          <Text style={[styles.locationText, { color: colors.textMuted }]}>Buscando posição do dispositivo...</Text>
        ) : location ? (
          <View>
            <Text style={[styles.locationValue, { color: colors.text }]}>Latitude: {location.latitude.toFixed(5)}</Text>
            <Text style={[styles.locationValue, { color: colors.text }]}>Longitude: {location.longitude.toFixed(5)}</Text>
            <Text style={[styles.locationText, { color: colors.textMuted }]}>GPS ativo e pronto para calcular distâncias na tela de detalhes.</Text>
          </View>
        ) : (
          <Text style={[styles.locationText, { color: colors.danger }]}>{errorMsg || 'Ative a permissão de localização para usar o sensor.'}</Text>
        )}
      </View>

      <View style={[styles.tipCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Por que este app atende o trabalho</Text>
        <Text style={[styles.tipText, { color: colors.textMuted }]}>• Navegação por abas e pilha</Text>
        <Text style={[styles.tipText, { color: colors.textMuted }]}>• Tela de listagem com FlatList otimizada</Text>
        <Text style={[styles.tipText, { color: colors.textMuted }]}>• Uso real de geolocalização com Expo Location</Text>
        <Text style={[styles.tipText, { color: colors.textMuted }]}>• Componentes separados e reutilizáveis</Text>
      </View>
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
    gap: 18,
  },
  heroCard: {
    borderRadius: 28,
    padding: 22,
  },
  heroEyebrow: {
    color: '#CCFBF1',
    fontWeight: '700',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '800',
  },
  heroText: {
    color: '#E6FFFB',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 12,
  },
  heroButtons: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
    marginTop: 18,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  primaryButtonText: {
    fontWeight: '700',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 14,
    flexWrap: 'wrap',
  },
  locationCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 18,
  },
  locationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  locationValue: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  locationText: {
    fontSize: 14,
    lineHeight: 21,
  },
  tipCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 18,
  },
  tipText: {
    fontSize: 14,
    lineHeight: 22,
    marginTop: 8,
  },
});
