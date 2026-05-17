import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions, ScrollView, Platform } from 'react-native';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Users, 
  Package, 
  BarChart3, 
  Settings, 
  LogOut,
  X,
} from 'lucide-react-native';
import { Colors } from '../constants/Colors';

interface SideNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: ShoppingCart, label: 'Orders', active: false },
  { icon: Users, label: 'Customers', active: false },
  { icon: Package, label: 'Products', active: false },
  { icon: BarChart3, label: 'Analytics', active: false },
  { icon: Settings, label: 'Settings', active: false },
];

// ─── Breakpoints ────────────────────────────────────────────────────────────
// Desktop (≥1024): Fixed sidebar, fully expanded, NO collapse toggle
// Tablet (768–1023): Fixed sidebar, icon-only (collapsed)
// Mobile (<768):    Off-screen drawer, opens via hamburger

const SIDEBAR_EXPANDED = 240;
const SIDEBAR_COLLAPSED = 70;
const MOBILE_DRAWER_WIDTH = 280;

export const SideNav: React.FC<SideNavProps> = ({ isOpen, onClose }) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;
  const isDesktop = width >= 1024;

  // Desktop = always expanded, Tablet = always collapsed, Mobile = expanded when open
  const isExpanded = isDesktop || isMobile;

  // Sidebar width per breakpoint
  const getSidebarWidth = () => {
    if (isMobile) return MOBILE_DRAWER_WIDTH;
    if (isTablet) return SIDEBAR_COLLAPSED;
    return SIDEBAR_EXPANDED;
  };
  const sidebarWidth = getSidebarWidth();

  // ─── Mobile: drawer hidden by default, slides in when isOpen ──────────
  if (isMobile) {
    return (
      <>
        {/* Dark backdrop overlay */}
        {isOpen && (
          <TouchableOpacity
            style={styles.backdrop}
            activeOpacity={1}
            onPress={onClose}
          />
        )}

        {/* Drawer */}
        <View
          style={[
            styles.mobileDrawer,
            {
              width: MOBILE_DRAWER_WIDTH,
              ...(Platform.OS === 'web'
                ? {
                    transform: `translateX(${isOpen ? 0 : -MOBILE_DRAWER_WIDTH}px)`,
                    transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  } as any
                : {
                    transform: [{ translateX: isOpen ? 0 : -MOBILE_DRAWER_WIDTH }],
                  }),
            },
          ]}
        >
          {/* Drawer header with close button */}
          <View style={styles.mobileHeader}>
            <Text style={styles.brand}>ECOMMERCE</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X color={Colors.textMuted} size={20} />
            </TouchableOpacity>
          </View>

          {/* Menu */}
          <ScrollView contentContainerStyle={styles.menuContainer}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.menuItem, item.active && styles.activeMenuItem]}
                onPress={onClose}
              >
                <item.icon
                  size={22}
                  color={item.active ? Colors.primary : Colors.textMuted}
                />
                <Text style={[styles.menuLabel, item.active && styles.activeMenuLabel]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Logout */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.menuItem}>
              <LogOut size={22} color={Colors.danger} />
              <Text style={[styles.menuLabel, { color: Colors.danger }]}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </>
    );
  }

  // ─── Tablet & Desktop: fixed sidebar ──────────────────────────────────
  return (
    <View
      style={[
        styles.container,
        { width: sidebarWidth },
      ]}
    >
      {/* Header — no toggle on desktop, no toggle on tablet */}
      <View style={[styles.header, !isExpanded && styles.headerCollapsed]}>
        {isExpanded && <Text style={styles.brand}>ECOMMERCE</Text>}
      </View>

      <ScrollView contentContainerStyle={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.menuItem,
              item.active && styles.activeMenuItem,
              !isExpanded && styles.menuItemCollapsed,
            ]}
          >
            <item.icon
              size={22}
              color={item.active ? Colors.primary : Colors.textMuted}
            />
            {isExpanded && (
              <Text style={[styles.menuLabel, item.active && styles.activeMenuLabel]}>
                {item.label}
              </Text>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={[styles.menuItem, !isExpanded && styles.menuItemCollapsed]}>
          <LogOut size={22} color={Colors.danger} />
          {isExpanded && <Text style={[styles.menuLabel, { color: Colors.danger }]}>Logout</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  // ─── Desktop / Tablet container ─────────────────────────────────────────
  container: {
    backgroundColor: Colors.card,
    height: '100%',
    borderRightWidth: 1,
    borderRightColor: Colors.border,
    paddingVertical: 20,
    zIndex: 2000,
    overflow: 'hidden',
    ...(Platform.OS === 'web' ? { transition: 'width 0.25s ease-in-out' } as any : {}),
  },

  // ─── Mobile backdrop ──────────────────────────────────────────────────
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    zIndex: 2500,
  },

  // ─── Mobile drawer ────────────────────────────────────────────────────
  mobileDrawer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    backgroundColor: Colors.card,
    zIndex: 3000,
    paddingVertical: 16,
    borderRightWidth: 1,
    borderRightColor: Colors.border,
    ...(Platform.OS === 'web'
      ? { boxShadow: '4px 0 24px rgba(0, 0, 0, 0.4)' } as any
      : {
          elevation: 20,
          shadowColor: '#000',
          shadowOffset: { width: 4, height: 0 },
          shadowOpacity: 0.4,
          shadowRadius: 12,
        }),
  },

  // ─── Mobile drawer header ────────────────────────────────────────────
  mobileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    marginBottom: 10,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ─── Shared ───────────────────────────────────────────────────────────
  hidden: {
    display: 'none',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 20,
    marginBottom: 30,
    height: 40,
  },
  headerCollapsed: {
    justifyContent: 'center',
    paddingHorizontal: 0,
  },

  brand: {
    color: Colors.text,
    fontWeight: '900',
    fontSize: 18,
    letterSpacing: 1,
  },

  menuContainer: {
    paddingHorizontal: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 5,
  },
  menuItemCollapsed: {
    justifyContent: 'center',
    paddingHorizontal: 0,
  },
  activeMenuItem: {
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
  },
  menuLabel: {
    color: Colors.textMuted,
    marginLeft: 15,
    fontSize: 16,
    fontWeight: '500',
  },
  activeMenuLabel: {
    color: Colors.primary,
  },
  footer: {
    paddingHorizontal: 12,
    marginTop: 'auto',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 20,
  },
});
