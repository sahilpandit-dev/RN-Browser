import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Interface for reqres.in/api/users response
export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

interface Props {
  user: User;
  onPress: () => void;
}

export const UserCard: React.FC<Props> = ({ user, onPress }) => {
  const domain = user.email.split('@')[1] ?? '';

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Image source={{ uri: user.avatar }} style={styles.avatar} />

      <View style={styles.info}>
        <Text style={styles.name}>
          {user.first_name} {user.last_name}
        </Text>
        <View style={styles.row}>
          <Ionicons name="mail-outline" size={13} color="#9CA3AF" />
          <Text style={styles.email}>{user.email}</Text>
        </View>
        <View style={styles.row}>
          <Ionicons name="globe-outline" size={13} color="#9CA3AF" />
          <Text style={styles.domain}>{domain}</Text>
        </View>
      </View>

      <View style={styles.idBadge}>
        <Text style={styles.idText}>#{user.id}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F3F4F6',
  },
  info: {
    flex: 1,
    marginLeft: 14,
    gap: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  email: {
    fontSize: 13,
    color: '#6B7280',
  },
  domain: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  idBadge: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  idText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4F46E5',
  },
});
