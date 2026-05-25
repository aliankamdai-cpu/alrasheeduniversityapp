import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../hooks/useTheme';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { colors } from '../../constants/colors';

interface Announcement {
  id: string;
  title: string;
  message: string;
  category: 'urgent' | 'course' | 'campus';
  timestamp: Date;
  isRead: boolean;
}

interface Course {
  id: string;
  code: string;
  name: string;
  time: string;
  location: string;
  instructor: string;
}

const DashboardScreen: React.FC = () => {
  const theme = useTheme();
  const [refreshing, setRefreshing] = React.useState(false);

  // Mock data - replace with API calls
  const upcomingClasses: Course[] = [
    {
      id: '1',
      code: 'CS301',
      name: 'Data Structures',
      time: '10:00 AM - 11:30 AM',
      location: 'Building A, Room 204',
      instructor: 'Dr. Ahmed Hassan',
    },
    {
      id: '2',
      code: 'MATH205',
      name: 'Linear Algebra',
      time: '01:00 PM - 02:30 PM',
      location: 'Building B, Room 101',
      instructor: 'Prof. Sarah Mahmoud',
    },
  ];

  const announcements: Announcement[] = [
    {
      id: '1',
      title: 'Urgent: Campus Closure',
      message: 'University will be closed tomorrow due to weather conditions.',
      category: 'urgent',
      timestamp: new Date(),
      isRead: false,
    },
    {
      id: '2',
      title: 'New Assignment Posted',
      message: 'Assignment 3 for Data Structures has been published.',
      category: 'course',
      timestamp: new Date(),
      isRead: false,
    },
    {
      id: '3',
      title: 'Career Fair Next Week',
      message: 'Join us for the annual career fair with 50+ companies.',
      category: 'campus',
      timestamp: new Date(),
      isRead: true,
    },
  ];

  const quickActions = [
    { icon: 'calendar', label: 'Schedule', screen: 'Courses' },
    { icon: 'book-open', label: 'Courses', screen: 'Courses' },
    { icon: 'clipboard-check', label: 'Attendance', screen: 'Attendance' },
    { icon: 'file-document', label: 'Grades', screen: 'Grades' },
    { icon: 'library', label: 'Library', screen: 'Library' },
    { icon: 'wallet', label: 'Finance', screen: 'Finance' },
  ];

  const onRefresh = async () => {
    setRefreshing(true);
    // Add API calls here to refresh data
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const getAnnouncementColor = (category: string) => {
    switch (category) {
      case 'urgent':
        return { bg: '#FED7AA', border: '#FDB4A2', text: '#9A3412' };
      case 'course':
        return { bg: '#DBEAFE', border: '#3B82F6', text: '#1E40AF' };
      case 'campus':
        return { bg: '#D1FAE5', border: '#10B981', text: '#065F46' };
      default:
        return { bg: '#F1F5F9', border: '#94A3B8', text: '#1E293B' };
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greetingText}>Welcome back,</Text>
            <Text style={styles.userNameText}>Ahmed Mohamed</Text>
            <Text style={styles.programText}>Computer Science - Year 3</Text>
          </View>
          <TouchableOpacity style={styles.profileButton}>
            <Icon name="account-circle" size={40} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Quick Stats */}
        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Icon name="clock-outline" size={24} color={colors.secondary} />
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Classes Today</Text>
          </Card>
          <Card style={styles.statCard}>
            <Icon name="check-circle-outline" size={24} color={colors.success} />
            <Text style={styles.statValue}>92%</Text>
            <Text style={styles.statLabel}>Attendance</Text>
          </Card>
          <Card style={styles.statCard}>
            <Icon name="star-outline" size={24} color={colors.warning} />
            <Text style={styles.statValue}>3.75</Text>
            <Text style={styles.statLabel}>GPA</Text>
          </Card>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity key={index} style={styles.quickActionButton}>
                <View style={[styles.quickActionIcon, { backgroundColor: colors.lightBlue }]}>
                  <Icon name={action.icon} size={24} color={colors.primary} />
                </View>
                <Text style={[styles.quickActionLabel, { color: theme.text }]}>
                  {action.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Upcoming Classes */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Upcoming Classes</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          {upcomingClasses.map((course) => (
            <Card key={course.id} style={styles.courseCard}>
              <View style={styles.courseHeader}>
                <View>
                  <Text style={styles.courseCode}>{course.code}</Text>
                  <Text style={[styles.courseName, { color: theme.text }]}>
                    {course.name}
                  </Text>
                </View>
                <Icon name="chevron-right" size={24} color={colors.secondary} />
              </View>
              <View style={styles.courseDetails}>
                <View style={styles.courseDetailItem}>
                  <Icon name="clock-outline" size={16} color={colors.gray} />
                  <Text style={[styles.courseDetailText, { color: theme.textSecondary }]}>
                    {course.time}
                  </Text>
                </View>
                <View style={styles.courseDetailItem}>
                  <Icon name="map-marker" size={16} color={colors.gray} />
                  <Text style={[styles.courseDetailText, { color: theme.textSecondary }]}>
                    {course.location}
                  </Text>
                </View>
              </View>
              <Text style={[styles.instructorText, { color: theme.textSecondary }]}>
                {course.instructor}
              </Text>
            </Card>
          ))}
        </View>

        {/* Announcements */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Announcements</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          {announcements.map((announcement) => {
            const announcementStyle = getAnnouncementColor(announcement.category);
            return (
              <Card
                key={announcement.id}
                style={[
                  styles.announcementCard,
                  { backgroundColor: announcementStyle.bg, borderColor: announcementStyle.border },
                ]}
              >
                <View style={styles.announcementHeader}>
                  <View style={styles.announcementBadge}>
                    <Text style={[styles.badgeText, { color: announcementStyle.text }]}>
                      {announcement.category.toUpperCase()}
                    </Text>
                  </View>
                  {!announcement.isRead && (
                    <View style={styles.unreadDot} />
                  )}
                </View>
                <Text style={[styles.announcementTitle, { color: announcementStyle.text }]}>
                  {announcement.title}
                </Text>
                <Text style={[styles.announcementMessage, { color: announcementStyle.text }]}>
                  {announcement.message}
                </Text>
                <Text style={[styles.announcementTime, { color: announcementStyle.text }]}>
                  {announcement.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
              </Card>
            );
          })}
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab}>
        <Icon name="plus" size={28} color={colors.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greetingText: {
    fontSize: 14,
    color: colors.white,
    opacity: 0.9,
  },
  userNameText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
    marginTop: 4,
  },
  programText: {
    fontSize: 12,
    color: colors.white,
    opacity: 0.8,
    marginTop: 4,
  },
  profileButton: {
    padding: 4,
  },
  scrollView: {
    flex: 1,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: -20,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    padding: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 4,
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  seeAllText: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '600',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 16,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionLabel: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  courseCard: {
    marginBottom: 12,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  courseCode: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  courseName: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },
  courseDetails: {
    flexDirection: 'column',
    gap: 8,
    marginBottom: 8,
  },
  courseDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  courseDetailText: {
    fontSize: 13,
  },
  instructorText: {
    fontSize: 12,
    fontStyle: 'italic',
  },
  announcementCard: {
    marginBottom: 12,
    borderWidth: 2,
  },
  announcementHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  announcementBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
  announcementTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  announcementMessage: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },
  announcementTime: {
    fontSize: 11,
    opacity: 0.7,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default DashboardScreen;
