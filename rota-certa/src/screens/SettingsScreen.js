import React from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { places } from '../data/places';
import { darkTheme, lightTheme } from '../theme/palette';
import SettingItem from '../components/SettingItem';

export default function SettingsScreen() {
  const { darkMode, toggleDarkMode, favorites } = useAppContext();
  const colors = darkMode ? darkTheme : lightTheme;

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.profileCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={[styles.avatar, { backgroundColor: `${colors.primary}15` }]}>
          <Ionicons name="person-outline" size={34} color={colors.primary} />
        </View>
        <Text style={[styles.name, { color: colors.text }]}>Usuário Expo</Text>
        <Text style={[styles.role, { color: colors.textMuted }]}>Perfil demonstrativo para o trabalho mobile</Text>
      </View>

      <SettingItem
        icon="moon-outline"
        title="Tema escuro"
        description="Alterna entre modo claro e escuro para mostrar personalização da interface."
        colors={colors}
        rightElement={
          <Switch
            value={darkMode}
            onValueChange={toggleDarkMode}
            trackColor={{ false: '#CBD5E1', true: `${colors.primary}88` }}
            thumbColor={darkMode ? colors.primary : '#FFFFFF'}
          />
        }
      />

      <SettingItem
        icon="heart-outline"
        title="Favoritos salvos"
        description={`Você possui ${favorites.length} lugar(es) marcado(s) como favorito(s).`}
        colors={colors}
        rightElement={<Text style={[styles.metric, { color: colors.text }]}>{favorites.length}</Text>}
      />

      <SettingItem
        icon="list-outline"
        title="Itens da listagem"
        description="A tela de listagem usa FlatList e mostra pelo menos 10 itens conforme solicitado."
        colors={colors}
        rightElement={<Text style={[styles.metric, { color: colors.text }]}>{places.length}</Text>}
      />

      <View style={[styles.footerCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.footerTitle, { color: colors.text }]}>Resumo técnico</Text>
        <Text style={[styles.footerText, { color: colors.textMuted }]}>React Native + Expo, navegação em abas e pilha, sensor de geolocalização, hooks, props, estado local e componentes reutilizáveis.</Text>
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
  },
  profileCard: {
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    padding: 22,
    marginBottom: 18,
  },
  avatar: {
    width: 78,
    height: 78,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
  },
  role: {
    marginTop: 8,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
  },
  metric: {
    fontSize: 20,
    fontWeight: '800',
  },
  footerCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    marginTop: 4,
  },
  footerTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 10,
  },
  footerText: {
    fontSize: 14,
    lineHeight: 22,
  },
});
