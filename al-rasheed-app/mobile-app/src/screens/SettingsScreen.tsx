import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

export default function SettingsScreen({ navigation }: any) {
  const settingsSections = [
    {
      title: 'Account',
      items: [
        {
          icon: 'person-outline',
          label: 'Edit Profile',
          value: '',
          action: () => navigation.navigate('Profile'),
        },
        {
          icon: 'shield-checkmark-outline',
          label: 'Privacy & Security',
          value: '',
          action: () => navigation.navigate('Privacy'),
        },
        {
          icon: 'fingerprint-outline',
          label: 'Biometric Login',
          value: 'Enabled',
          action: () => {},
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: 'language-outline',
          label: 'Language',
          value: 'English',
          action: () => {},
        },
        {
          icon: 'moon-outline',
          label: 'Dark Mode',
          value: 'System',
          action: () => {},
        },
        {
          icon: 'notifications-outline',
          label: 'Notifications',
          value: '',
          action: () => navigation.navigate('Notifications'),
        },
      ],
    },
    {
      title: 'Accessibility',
      items: [
        {
          icon: 'text-outline',
          label: 'Text Size',
          value: 'Medium',
          action: () => {},
        },
        {
          icon: 'contrast-outline',
          label: 'High Contrast',
          value: 'Off',
          action: () => {},
        },
        {
          icon: 'volume-high-outline',
          label: 'Screen Reader',
          value: 'Off',
          action: () => {},
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: 'help-circle-outline',
          label: 'Help Center',
          value: '',
          action: () => navigation.navigate('Help'),
        },
        {
          icon: 'chatbubble-ellipses-outline',
          label: 'Contact Support',
          value: '',
          action: () => navigation.navigate('Contact'),
        },
        {
          icon: 'document-text-outline',
          label: 'Terms of Service',
          value: '',
          action: () => {},
        },
        {
          icon: 'lock-closed-outline',
          label: 'Privacy Policy',
          value: '',
          action: () => {},
        },
      ],
    },
  ];

  const handleLogout = () => {
    // Logout logic
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Settings Sections */}
      {settingsSections.map((section, sectionIndex) => (
        <View key={section.title} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          
          <View style={styles.sectionContent}>
            {section.items.map((item, itemIndex) => (
              <TouchableOpacity
                key={item.label}
                style={[
                  styles.settingItem,
                  itemIndex < section.items.length - 1 && styles.settingItemBorder,
                ]}
                onPress={item.action}
              >
                <View style={styles.settingIconContainer}>
                  <Ionicons name={item.icon as any} size={22} color={Colors.secondary} />
                </View>
                
                <View style={styles.settingContent}>
                  <Text style={styles.settingLabel}>{item.label}</Text>
                  {item.value !== '' && (
                    <Text style={styles.settingValue}>{item.value}</Text>
                  )}
                </View>

                <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}

      {/* App Info */}
      <View style={styles.appInfoSection}>
        <View style={styles.appInfoCard}>
          <View style={styles.appLogo}>
            <Ionicons name="school" size={32} color={Colors.primary} />
          </View>
          <Text style={styles.appName}>Al Rasheed University</Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
          <Text style={styles.appBuild}>Build 2024.1</Text>
        </View>
      </View>

      {/* Logout Button */}
      <View style={styles.logoutSection}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={22} color={Colors.error} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2024 Al Rasheed University</Text>
        <Text style={styles.footerSubtext}>All rights reserved</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 12,
    marginLeft: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionContent: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: Colors.white,
  },
  settingItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.secondary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingContent: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  settingValue: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  appInfoSection: {
    paddingHorizontal: 20,
    marginTop: 32,
  },
  appInfoCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  appLogo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E0E7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  appName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  appVersion: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  appBuild: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  logoutSection: {
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 32,
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.error + '10',
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.error + '30',
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.error,
    marginLeft: 8,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  footerSubtext: {
    fontSize: 10,
    color: Colors.textSecondary,
    marginTop: 4,
  },
});
