import React from 'react';
import { Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import PlacesScreen from '../screens/PlacesScreen';
import DetailsScreen from '../screens/DetailsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { useAppContext } from '../context/AppContext';
import { darkTheme, lightTheme } from '../theme/palette';
import { places } from '../data/places';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function FavoriteCounter({ colors, count }) {
  return (
    <View
      style={{
        minWidth: 28,
        height: 28,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: `${colors.accent}22`,
        paddingHorizontal: 8,
      }}
    >
      <Text style={{ color: colors.text, fontWeight: '800' }}>{count}</Text>
    </View>
  );
}

function TabsNavigator() {
  const { darkMode, favorites } = useAppContext();
  const colors = darkMode ? darkTheme : lightTheme;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: colors.card,
        },
        headerTitleStyle: {
          color: colors.text,
          fontWeight: '800',
        },
        headerTintColor: colors.text,
        headerShadowVisible: false,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          height: 66,
          paddingTop: 6,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: {
          fontWeight: '700',
        },
        sceneStyle: {
          backgroundColor: colors.background,
        },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            HomeTab: 'home-outline',
            PlacesTab: 'list-outline',
            SettingsTab: 'settings-outline',
          };

          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          title: 'Início',
          headerRight: () => <FavoriteCounter colors={colors} count={favorites.length} />,
          tabBarLabel: 'Início',
        }}
      />
      <Tab.Screen
        name="PlacesTab"
        component={PlacesScreen}
        options={{
          title: 'Lugares',
          headerRight: () => <FavoriteCounter colors={colors} count={places.length} />,
          tabBarLabel: 'Lugares',
        }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsScreen}
        options={{
          title: 'Configurações',
          tabBarLabel: 'Ajustes',
        }}
      />
    </Tab.Navigator>
  );
}

export default function MainNavigator() {
  const { darkMode } = useAppContext();
  const colors = darkMode ? darkTheme : lightTheme;

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.card,
        },
        headerTintColor: colors.text,
        headerTitleStyle: {
          fontWeight: '800',
        },
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen
        name="Tabs"
        component={TabsNavigator}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={({ route }) => {
          const selectedPlace = places.find((item) => item.id === route.params?.placeId);
          return {
            title: selectedPlace?.title || 'Detalhes',
          };
        }}
      />
    </Stack.Navigator>
  );
}
