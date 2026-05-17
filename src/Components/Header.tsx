import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Menu, Bell, User, Search } from 'lucide-react-native';
import { Colors } from '../constants/Colors';

interface HeaderProps {
  onMenuPress: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuPress }) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={styles.header}>
      <View style={styles.leftSection}>
        {isMobile && (
          <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
            <Menu color={Colors.text} size={24} />
          </TouchableOpacity>
        )}
        <Text style={styles.logo}>Shop<Text style={{ color: Colors.primary }}>Dash</Text></Text>
      </View>

      {!isMobile && (
        <View style={styles.searchBar}>
          <Search color={Colors.textMuted} size={20} />
          <Text style={styles.searchText}>Search dashboard...</Text>
        </View>
      )}

      <View style={styles.rightSection}>
        <TouchableOpacity style={styles.iconButton}>
          <Bell color={Colors.text} size={22} />
          <View style={styles.badge} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.profileButton}>
          <View style={styles.avatar}>
            <User color={Colors.text} size={20} />
          </View>
          {!isMobile && <Text style={styles.userName}>Alex Smith</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 70,
    backgroundColor: Colors.card,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    zIndex: 1000,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuButton: {
    marginRight: 15,
  },
  logo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.text,
  },
  searchBar: {
    flex: 1,
    maxWidth: 400,
    height: 40,
    backgroundColor: Colors.background,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginHorizontal: 40,
  },
  searchText: {
    color: Colors.textMuted,
    marginLeft: 10,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    marginRight: 20,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.danger,
    borderWidth: 2,
    borderColor: Colors.card,
  },
  profileButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    color: Colors.text,
    marginLeft: 10,
    fontWeight: '500',
  },
});
