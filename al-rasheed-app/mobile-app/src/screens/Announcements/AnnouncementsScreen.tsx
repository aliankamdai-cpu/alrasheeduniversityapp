import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../hooks/useTheme';
import Card from '../../components/Card';
import { colors } from '../../constants/colors';

const AnnouncementsScreen: React.FC = () => {
  const theme = useTheme();

  // Mock data - replace with API calls
  const announcements = [
    {
      id: '1',
      title: 'Urgent: Campus Closure Due to Weather',
      message: 'Al Rasheed University will be closed tomorrow, January 15th, due to severe weather conditions. All classes and exams are postponed. Please stay safe and monitor the app for updates.',
      category: 'urgent' as const,
      priority: 'critical' as const,
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      isRead: false,
      requiresConfirmation: true,
      author: 'University Administration',
    },
    {
      id: '2',
      title: 'New Assignment Posted: Data Structures',
      message: 'Assignment 3 on Graph Algorithms has been published on the LMS. Submission deadline is January 20th at 11:59 PM. Late submissions will not be accepted.',
      category: 'course' as const,
      priority: 'high' as const,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      isRead: false,
      requiresConfirmation: false,
      author: 'Dr. Ahmed Hassan',
    },
    {
      id: '3',
      title: 'Career Fair 2024 - Registration Open',
      message: 'The annual Al Rasheed Career Fair will be held on January 25-26 in the Main Hall. Over 50 companies will be recruiting. Register now through the student portal to secure your spot.',
      category: 'campus' as const,
      priority: 'normal' as const,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
      isRead: true,
      requiresConfirmation: false,
      author: 'Career Services',
    },
    {
      id: '4',
      title: 'Library Extended Hours During Exams',
      message: 'During the final exam period (Jan 20 - Feb 5), the library will be open 24/7. Study rooms can be booked through the app. Good luck with your preparations!',
      category: 'campus' as const,
      priority: 'normal' as const,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      isRead: true,
      requiresConfirmation: false,
      author: 'Library Services',
    },
    {
      id: '5',
      title: 'Scholarship Applications Now Open',
      message: 'Applications for the Spring 2024 merit-based scholarships are now open. Deadline is February 1st. Visit the financial aid office or apply online through the student portal.',
      category: 'admin' as const,
      priority: 'high' as const,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
      isRead: false,
      requiresConfirmation: false,
      author: 'Financial Aid Office',
    },
  ];

  const getCategoryStyle = (category: string) => {
    switch (category) {
      case 'urgent':
        return { bg: '#FED7AA', border: '#FDB4A2', text: '#9A3412', icon: 'alert-circle' };
      case 'course':
        return { bg: '#DBEAFE', border: '#3B82F6', text: '#1E40AF', icon: 'book-open' };
      case 'campus':
        return { bg: '#D1FAE5', border: '#10B981', text: '#065F46', icon: 'home-city' };
      case 'program':
        return { bg: '#EDE9FE', border: '#8B5CF6', text: '#5B21B6', icon: 'graduation-cap' };
      case 'admin':
        return { bg: '#F1F5F9', border: '#64748B', text: '#1E293B', icon: 'building' };
      default:
        return { bg: '#F1F5F9', border: '#94A3B8', text: '#1E293B', icon: 'information' };
    }
  };

  const formatTimeAgo = (date: Date): string => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Announcements</Text>
          <View style={styles.unreadBadge}>
            <Icon name="bell-outline" size={20} color={colors.white} />
            <Text style={styles.unreadCount}>3</Text>
          </View>
        </View>
        <Text style={styles.headerSubtitle}>Stay updated with university news</Text>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <View style={styles.filterTabActive}>
          <Text style={styles.filterTabTextActive}>All</Text>
        </View>
        <View style={styles.filterTab}>
          <Text style={styles.filterTabText}>Urgent</Text>
        </View>
        <View style={styles.filterTab}>
          <Text style={styles.filterTabText}>Courses</Text>
        </View>
        <View style={styles.filterTab}>
          <Text style={styles.filterTabText}>Campus</Text>
        </View>
      </View>

      {/* Announcements List */}
      <View style={styles.listContainer}>
        {announcements.map((announcement) => {
          const style = getCategoryStyle(announcement.category);
          
          return (
            <Card
              key={announcement.id}
              style={[
                styles.announcementCard,
                { backgroundColor: style.bg, borderColor: style.border },
                !announcement.isRead && styles.unreadCard,
              ]}
            >
              <View style={styles.cardHeader}>
                <View style={styles.categoryBadge}>
                  <Icon name={style.icon} size={14} color={style.text} />
                  <Text style={[styles.categoryText, { color: style.text }]}>
                    {announcement.category.toUpperCase()}
                  </Text>
                </View>
                
                <View style={styles.metaRow}>
                  {!announcement.isRead && <View style={styles.unreadDot} />}
                  <Text style={[styles.timeText, { color: style.text }]}>
                    {formatTimeAgo(announcement.timestamp)}
                  </Text>
                </View>
              </View>

              <Text style={[styles.titleText, { color: style.text }]}>
                {announcement.title}
              </Text>
              
              <Text style={[styles.messageText, { color: style.text }]}>
                {announcement.message}
              </Text>

              <View style={styles.footer}>
                <View style={styles.authorRow}>
                  <Icon name="account-circle" size={16} color={style.text} />
                  <Text style={[styles.authorText, { color: style.text }]}>
                    {announcement.author}
                  </Text>
                </View>

                {announcement.requiresConfirmation && !announcement.isRead && (
                  <View style={styles.confirmButton}>
                    <Text style={[styles.confirmButtonText, { color: style.text }]}>
                      Confirm Reading
                    </Text>
                  </View>
                )}
              </View>
            </Card>
          );
        })}
      </View>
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
    paddingBottom: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  unreadBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  unreadCount: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
  },
  headerSubtitle: {
    fontSize: 13,
    color: colors.white,
    opacity: 0.9,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 8,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.lightBlue,
  },
  filterTabActive: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.secondary,
  },
  filterTabText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
  filterTabTextActive: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.white,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  announcementCard: {
    marginBottom: 16,
    borderWidth: 2,
  },
  unreadCard: {
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.6)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 6,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
  timeText: {
    fontSize: 11,
    fontWeight: '500',
  },
  titleText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    lineHeight: 22,
  },
  messageText: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  authorText: {
    fontSize: 12,
    fontWeight: '500',
  },
  confirmButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  confirmButtonText: {
    fontSize: 11,
    fontWeight: '600',
  },
});

export default AnnouncementsScreen;
