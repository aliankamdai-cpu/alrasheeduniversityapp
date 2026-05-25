import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../hooks/useTheme';
import Card from '../../components/Card';
import { colors } from '../../constants/colors';

interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  instructor: string;
  schedule: string;
  location: string;
  enrolled: number;
  capacity: number;
  department: string;
  prerequisites: string[];
  description: string;
  isEnrolled: boolean;
  isWaitlisted: boolean;
}

const CoursesScreen: React.FC = () => {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'enrolled' | 'available'>('all');
  const [refreshing, setRefreshing] = useState(false);

  // Mock data - replace with API calls
  const courses: Course[] = [
    {
      id: '1',
      code: 'CS301',
      name: 'Data Structures and Algorithms',
      credits: 3,
      instructor: 'Dr. Ahmed Hassan',
      schedule: 'Mon, Wed 10:00-11:30 AM',
      location: 'Building A, Room 204',
      enrolled: 45,
      capacity: 50,
      department: 'Computer Science',
      prerequisites: ['CS201', 'MATH101'],
      description: 'Advanced study of data structures including trees, graphs, and hash tables.',
      isEnrolled: true,
      isWaitlisted: false,
    },
    {
      id: '2',
      code: 'CS305',
      name: 'Database Systems',
      credits: 3,
      instructor: 'Prof. Sarah Mahmoud',
      schedule: 'Tue, Thu 01:00-02:30 PM',
      location: 'Building B, Room 101',
      enrolled: 48,
      capacity: 50,
      department: 'Computer Science',
      prerequisites: ['CS201'],
      description: 'Relational database design, SQL, normalization, and transaction management.',
      isEnrolled: true,
      isWaitlisted: false,
    },
    {
      id: '3',
      code: 'CS401',
      name: 'Artificial Intelligence',
      credits: 3,
      instructor: 'Dr. Omar Khalil',
      schedule: 'Mon, Wed 02:00-03:30 PM',
      location: 'Building A, Room 305',
      enrolled: 50,
      capacity: 50,
      department: 'Computer Science',
      prerequisites: ['CS301', 'MATH205'],
      description: 'Introduction to AI concepts including search algorithms, machine learning, and neural networks.',
      isEnrolled: false,
      isWaitlisted: true,
    },
    {
      id: '4',
      code: 'CS410',
      name: 'Web Development',
      credits: 3,
      instructor: 'Eng. Layla Ahmed',
      schedule: 'Tue, Thu 10:00-11:30 AM',
      location: 'Lab 3, Building C',
      enrolled: 35,
      capacity: 40,
      department: 'Computer Science',
      prerequisites: ['CS301'],
      description: 'Modern web development with React, Node.js, and cloud deployment.',
      isEnrolled: false,
      isWaitlisted: false,
    },
    {
      id: '5',
      code: 'MATH301',
      name: 'Advanced Calculus',
      credits: 4,
      instructor: 'Dr. Mohamed Ali',
      schedule: 'Mon, Wed, Fri 09:00-10:00 AM',
      location: 'Building D, Room 102',
      enrolled: 28,
      capacity: 35,
      department: 'Mathematics',
      prerequisites: ['MATH205'],
      description: 'Multivariable calculus, vector analysis, and differential equations.',
      isEnrolled: false,
      isWaitlisted: false,
    },
  ];

  const filters = [
    { key: 'all', label: 'All Courses', icon: 'grid' },
    { key: 'enrolled', label: 'My Courses', icon: 'check-circle' },
    { key: 'available', label: 'Available', icon: 'plus-circle' },
  ];

  const departments = ['All', 'Computer Science', 'Mathematics', 'Physics', 'Engineering'];
  const [selectedDept, setSelectedDept] = useState('All');

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const filteredCourses = courses.filter(course => {
    const matchesSearch = 
      course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDept = selectedDept === 'All' || course.department === selectedDept;
    
    let matchesFilter = true;
    if (selectedFilter === 'enrolled') {
      matchesFilter = course.isEnrolled;
    } else if (selectedFilter === 'available') {
      matchesFilter = !course.isEnrolled && !course.isWaitlisted && course.enrolled < course.capacity;
    }
    
    return matchesSearch && matchesDept && matchesFilter;
  });

  const getAvailabilityColor = (course: Course) => {
    if (course.isEnrolled) return { color: colors.success, text: 'Enrolled' };
    if (course.isWaitlisted) return { color: colors.warning, text: 'Waitlist' };
    if (course.enrolled >= course.capacity) return { color: colors.error, text: 'Full' };
    if (course.enrolled > course.capacity * 0.8) return { color: colors.warning, text: `${course.capacity - course.enrolled} Left` };
    return { color: colors.success, text: 'Open' };
  };

  const renderCourseCard = ({ item }: { item: Course }) => {
    const availability = getAvailabilityColor(item);
    
    return (
      <Card style={styles.courseCard}>
        <View style={styles.courseHeader}>
          <View style={styles.courseCodeContainer}>
            <Text style={styles.courseCode}>{item.code}</Text>
            <View style={[styles.badge, { backgroundColor: availability.color + '20' }]}>
              <Text style={[styles.badgeText, { color: availability.color }]}>
                {availability.text}
              </Text>
            </View>
          </View>
          <View style={styles.creditsBadge}>
            <Text style={styles.creditsText}>{item.credits} Credits</Text>
          </View>
        </View>

        <Text style={[styles.courseName, { color: theme.text }]}>{item.name}</Text>
        
        <Text style={[styles.courseDescription, { color: theme.textSecondary }]}>
          {item.description}
        </Text>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Icon name="account" size={16} color={colors.gray} />
            <Text style={[styles.infoText, { color: theme.textSecondary }]}>{item.instructor}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Icon name="calendar-clock" size={16} color={colors.gray} />
            <Text style={[styles.infoText, { color: theme.textSecondary }]}>{item.schedule}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Icon name="map-marker" size={16} color={colors.gray} />
            <Text style={[styles.infoText, { color: theme.textSecondary }]}>{item.location}</Text>
          </View>
          <View style={styles.infoItem}>
            <Icon name="account-group" size={16} color={colors.gray} />
            <Text style={[styles.infoText, { color: theme.textSecondary }]}>
              {item.enrolled}/{item.capacity}
            </Text>
          </View>
        </View>

        {item.prerequisites.length > 0 && (
          <View style={styles.prereqsContainer}>
            <Text style={[styles.prereqsLabel, { color: theme.textSecondary }]}>Prerequisites:</Text>
            <View style={styles.prereqsList}>
              {item.prerequisites.map((prereq, index) => (
                <View key={index} style={styles.prereqTag}>
                  <Text style={styles.prereqText}>{prereq}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={styles.actionsRow}>
          {!item.isEnrolled ? (
            <>
              <TouchableOpacity
                style={[
                  styles.actionButton,
                  styles.primaryButton,
                  { backgroundColor: item.enrolled >= item.capacity ? colors.gray : colors.primary },
                ]}
                disabled={item.enrolled >= item.capacity}
              >
                <Icon 
                  name={item.isWaitlisted ? 'clock-outline' : 'plus'} 
                  size={18} 
                  color={colors.white} 
                />
                <Text style={styles.actionButtonText}>
                  {item.isWaitlisted ? 'On Waitlist' : 'Enroll'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]}>
                <Icon name="information-outline" size={18} color={colors.secondary} />
                <Text style={[styles.actionButtonText, { color: colors.secondary }]}>Details</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <TouchableOpacity style={[styles.actionButton, styles.primaryButton]}>
                <Icon name="book-open" size={18} color={colors.white} />
                <Text style={styles.actionButtonText}>View Course</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]}>
                <Icon name="star-outline" size={18} color={colors.secondary} />
                <Text style={[styles.actionButtonText, { color: colors.secondary }]}>Rate</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <Text style={styles.headerTitle}>Courses</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Icon name="filter-variant" size={24} color={colors.white} />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: theme.cardBackground }]}>
          <Icon name="magnify" size={20} color={colors.gray} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search courses, codes, instructors..."
            placeholderTextColor={colors.gray}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Icon name="close" size={20} color={colors.gray} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterTabs}>
        {filters.map(filter => (
          <TouchableOpacity
            key={filter.key}
            style={[
              styles.filterTab,
              selectedFilter === filter.key && styles.filterTabActive,
            ]}
            onPress={() => setSelectedFilter(filter.key as any)}
          >
            <Icon 
              name={filter.icon} 
              size={18} 
              color={selectedFilter === filter.key ? colors.white : colors.secondary} 
            />
            <Text
              style={[
                styles.filterTabText,
                selectedFilter === filter.key && styles.filterTabTextActive,
              ]}
            >
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Department Filter */}
      <View style={styles.departmentScroll}>
        {departments.map(dept => (
          <TouchableOpacity
            key={dept}
            style={[
              styles.deptChip,
              selectedDept === dept && { backgroundColor: colors.primary },
            ]}
            onPress={() => setSelectedDept(dept)}
          >
            <Text
              style={[
                styles.deptChipText,
                selectedDept === dept && { color: colors.white },
              ]}
            >
              {dept}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Course List */}
      <FlatList
        data={filteredCourses}
        renderItem={renderCourseCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      />

      {/* Floating Action Button for Schedule */}
      <TouchableOpacity style={styles.fab}>
        <Icon name="calendar-view-week" size={24} color={colors.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  headerButton: {
    padding: 8,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
  },
  filterTabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 8,
  },
  filterTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.secondary,
    gap: 8,
  },
  filterTabActive: {
    backgroundColor: colors.secondary,
  },
  filterTabText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.secondary,
  },
  filterTabTextActive: {
    color: colors.white,
  },
  departmentScroll: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 8,
  },
  deptChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: colors.lightBlue,
  },
  deptChipText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.primary,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 80,
  },
  courseCard: {
    marginBottom: 16,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  courseCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  courseCode: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  creditsBadge: {
    backgroundColor: colors.lightBlue,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  creditsText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary,
  },
  courseName: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  courseDescription: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoText: {
    fontSize: 12,
  },
  prereqsContainer: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  prereqsLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 8,
  },
  prereqsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  prereqTag: {
    backgroundColor: colors.lightBlue,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  prereqText: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.primary,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    gap: 8,
  },
  primaryButton: {
    backgroundColor: colors.primary,
  },
  secondaryButton: {
    backgroundColor: colors.lightBlue,
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.white,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default CoursesScreen;
