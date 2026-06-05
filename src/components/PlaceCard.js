import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function PlaceCard({ item, favorite, colors, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.9 : 1,
          transform: [{ scale: pressed ? 0.99 : 1 }],
        },
      ]}
    >
      <View style={styles.row}>
        <View style={[styles.iconBox, { backgroundColor: `${colors.primary}15` }]}>
          <Ionicons name={item.icon} size={24} color={colors.primary} />
        </View>

        <View style={styles.content}>
          <View style={styles.headerRow}>
            <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>
            <Ionicons
              name={favorite ? 'heart' : 'heart-outline'}
              size={20}
              color={favorite ? '#EF4444' : colors.textMuted}
            />
          </View>

          <Text style={[styles.subtitle, { color: colors.textMuted }]}>
            {item.category} • {item.city}
          </Text>

          <View style={styles.badgeRow}>
            <View style={[styles.badge, { backgroundColor: `${colors.accent}18` }]}>
              <Ionicons name="star" size={14} color={colors.accent} />
              <Text style={[styles.badgeText, { color: colors.text }]}>{item.rating}</Text>
            </View>

            <View style={[styles.badge, { backgroundColor: `${colors.secondary}16` }]}>
              <Ionicons name="time-outline" size={14} color={colors.secondary} />
              <Text style={[styles.badgeText, { color: colors.text }]}>{item.duration}</Text>
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    flex: 1,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
    flexWrap: 'wrap',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
