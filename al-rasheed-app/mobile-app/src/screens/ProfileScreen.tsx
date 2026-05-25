import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { Styles } from '../constants/styles';

export default function ProfileScreen({ navigation }: any) {
  const [isEditing, setIsEditing] = useState(false);

  // Mock student data
  const student = {
    name: 'Ahmed Al-Mahmoud',
    studentId: '2021-CS-1234',
    email: 'ahmed.mahmoud@alrasheed.edu',
    phone: '+963 9XX XXX XXX',
    program: 'Computer Science',
    year: '3rd Year',
    gpa: '3.85',
    department: 'Faculty of Engineering',
    photo: null,
    emergencyContact: {
      name: 'Mahmoud Al-Ahmed (Father)',
      phone: '+963 9XX XXX XXX',
    },
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => navigation.replace('Login')
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header with University Branding */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
          <Ionicons 
            name={isEditing ? 'checkmark-circle' : 'create-outline'} 
            size={28} 
            color={Colors.secondary} 
          />
        </TouchableOpacity>
      </View>

      {/* Student ID Card */}
      <View style={styles.idCard}>
        <View style={styles.idCardHeader}>
          <View style={styles.universityLogo}>
            <Ionicons name="school" size={40} color={Colors.primary} />
          </View>
          <View>
            <Text style={styles.idCardUniversity}>Al Rasheed University</Text>
            <Text style={styles.idCardType}>Student ID</Text>
          </View>
        </View>
        
        <View style={styles.idCardBody}>
          <View style={styles.photoContainer}>
            <View style={styles.photoPlaceholder}>
              <Ionicons name="person" size={60} color={Colors.primary} />
            </View>
          </View>
          
          <View style={styles.studentInfo}>
            <Text style={styles.studentName}>{student.name}</Text>
            <Text style={styles.studentId}>ID: {student.studentId}</Text>
            <Text style={styles.studentProgram}>{student.program}</Text>
            <Text style={styles.studentYear}>{student.year}</Text>
          </View>
        </View>

        <View style={styles.idCardFooter}>
          <View style={styles.qrCode}>
            <Ionicons name="qr-code" size={80} color={Colors.textPrimary} />
          </View>
          <Text style={styles.validUntil}>Valid Until: 2025</Text>
        </View>
      </View>

      {/* Personal Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Information</Text>
        
        <View style={styles.infoRow}>
          <Ionicons name="mail-outline" size={20} color={Colors.secondary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{student.email}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="call-outline" size={20} color={Colors.secondary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Phone</Text>
            <Text style={styles.infoValue}>{student.phone}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="book-outline" size={20} color={Colors.secondary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Program</Text>
            <Text style={styles.infoValue}>{student.program}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="calendar-outline" size={20} color={Colors.secondary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Academic Year</Text>
            <Text style={styles.infoValue}>{student.year}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="stats-chart-outline" size={20} color={Colors.success} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>GPA</Text>
            <Text style={[styles.infoValue, styles.gpaText]}>{student.gpa}</Text>
          </View>
        </View>
      </View>

      {/* Academic Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Academic Details</Text>
        
        <View style={styles.infoRow}>
          <Ionicons name="business-outline" size={20} color={Colors.secondary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Department</Text>
            <Text style={styles.infoValue}>{student.department}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="card-outline" size={20} color={Colors.secondary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Student ID</Text>
            <Text style={styles.infoValue}>{student.studentId}</Text>
          </View>
        </View>
      </View>

      {/* Emergency Contact */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Emergency Contact</Text>
        
        <View style={styles.emergencyCard}>
          <View style={styles.emergencyHeader}>
            <Ionicons name="alert-circle" size={24} color={Colors.accent} />
            <Text style={styles.emergencyTitle}>Emergency Contact</Text>
          </View>
          
          <View style={styles.emergencyContent}>
            <Text style={styles.emergencyName}>{student.emergencyContact.name}</Text>
            <View style={styles.emergencyPhone}>
              <Ionicons name="call" size={16} color={Colors.primary} />
              <Text style={styles.emergencyPhoneText}>{student.emergencyContact.phone}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Actions</Text>
        
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="document-text-outline" size={24} color={Colors.primary} />
            <Text style={styles.actionText}>View Transcript</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="download-outline" size={24} color={Colors.primary} />
            <Text style={styles.actionText}>Download ID</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="shield-checkmark-outline" size={24} color={Colors.success} />
            <Text style={styles.actionText}>Verify Status</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="help-circle-outline" size={24} color={Colors.secondary} />
            <Text style={styles.actionText}>Support</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Settings & Logout */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.settingsButton} onPress={() => navigation.navigate('Settings')}>
          <Ionicons name="settings-outline" size={22} color={Colors.textSecondary} />
          <Text style={styles.settingsText}>App Settings</Text>
          <Ionicons name="chevron-forward" size={22} color={Colors.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingsButton} onPress={() => navigation.navigate('Privacy')}>
          <Ionicons name="lock-closed-outline" size={22} color={Colors.textSecondary} />
          <Text style={styles.settingsText}>Privacy & Security</Text>
          <Ionicons name="chevron-forward" size={22} color={Colors.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.settingsButton, styles.logoutButton]} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={22} color={Colors.error} />
          <Text style={[styles.settingsText, styles.logoutText]}>Logout</Text>
          <Ionicons name="chevron-forward" size={22} color={Colors.error} />
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Al Rasheed International Private University</Text>
        <Text style={styles.footerSubtext}>Science & Technology</Text>
        <Text style={styles.versionText}>App Version 1.0.0</Text>
      </View>
    </ScrollView>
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
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  idCard: {
    margin: 20,
    marginTop: 10,
    backgroundColor: Colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  idCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: Colors.primary,
  },
  universityLogo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  idCardUniversity: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
  idCardType: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  idCardBody: {
    flexDirection: 'row',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  photoContainer: {
    marginRight: 15,
  },
  photoPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E0E7FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  studentInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  studentName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  studentId: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  studentProgram: {
    fontSize: 14,
    color: Colors.secondary,
    fontWeight: '600',
    marginBottom: 2,
  },
  studentYear: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  idCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  qrCode: {
    padding: 5,
  },
  validUntil: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  infoContent: {
    marginLeft: 12,
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  gpaText: {
    color: Colors.success,
    fontWeight: '700',
  },
  emergencyCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.accent + '40',
  },
  emergencyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginLeft: 8,
  },
  emergencyContent: {
    marginLeft: 32,
  },
  emergencyName: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: '600',
    marginBottom: 6,
  },
  emergencyPhone: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emergencyPhoneText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
    marginLeft: 6,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '48%',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  actionText: {
    fontSize: 13,
    color: Colors.textPrimary,
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
  settingsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  settingsText: {
    flex: 1,
    fontSize: 15,
    color: Colors.textPrimary,
    marginLeft: 12,
  },
  logoutButton: {
    borderColor: Colors.error + '30',
    borderWidth: 1,
  },
  logoutText: {
    color: Colors.error,
  },
  footer: {
    padding: 30,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '600',
    textAlign: 'center',
  },
  footerSubtext: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  versionText: {
    fontSize: 10,
    color: Colors.textSecondary,
    marginTop: 8,
  },
});
