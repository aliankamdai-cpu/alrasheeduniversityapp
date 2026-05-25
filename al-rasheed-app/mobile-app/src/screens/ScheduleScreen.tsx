import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

export default function ScheduleScreen({ navigation }: any) {
  const [selectedDay, setSelectedDay] = useState('Monday');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  // Mock schedule data
  const scheduleData: any = {
    Monday: [
      {
        id: '1',
        course: 'Data Structures',
        code: 'CS-301',
        time: '09:00 - 10:30',
        location: 'Building A, Room 201',
        instructor: 'Dr. Sarah Ahmed',
        type: 'Lecture',
        color: Colors.primary,
      },
      {
        id: '2',
        course: 'Database Systems',
        code: 'CS-305',
        time: '11:00 - 12:30',
        location: 'Building B, Lab 3',
        instructor: 'Prof. Mahmoud Hassan',
        type: 'Lab',
        color: Colors.secondary,
      },
      {
        id: '3',
        course: 'Software Engineering',
        code: 'CS-310',
        time: '14:00 - 15:30',
        location: 'Building A, Room 305',
        instructor: 'Dr. Omar Khalil',
        type: 'Lecture',
        color: Colors.primary,
      },
    ],
    Tuesday: [
      {
        id: '4',
        course: 'Algorithms',
        code: 'CS-302',
        time: '10:00 - 11:30',
        location: 'Building C, Room 101',
        instructor: 'Dr. Layla Mohammad',
        type: 'Lecture',
        color: Colors.accent,
      },
      {
        id: '5',
        course: 'Web Development',
        code: 'CS-320',
        time: '13:00 - 15:00',
        location: 'Building B, Lab 2',
        instructor: 'Eng. Fatima Ali',
        type: 'Lab',
        color: Colors.secondary,
      },
    ],
    Wednesday: [
      {
        id: '6',
        course: 'Computer Networks',
        code: 'CS-315',
        time: '09:00 - 10:30',
        location: 'Building A, Room 205',
        instructor: 'Dr. Ahmed Sami',
        type: 'Lecture',
        color: Colors.primary,
      },
      {
        id: '7',
        course: 'Operating Systems',
        code: 'CS-308',
        time: '12:00 - 13:30',
        location: 'Building C, Room 302',
        instructor: 'Prof. Nour Hussein',
        type: 'Lecture',
        color: Colors.accent,
      },
    ],
    Thursday: [
      {
        id: '8',
        course: 'Artificial Intelligence',
        code: 'CS-401',
        time: '10:00 - 12:00',
        location: 'Building B, Room 401',
        instructor: 'Dr. Rania Khaled',
        type: 'Lecture',
        color: Colors.secondary,
      },
      {
        id: '9',
        course: 'Machine Learning Lab',
        code: 'CS-405',
        time: '14:00 - 16:00',
        location: 'Building D, AI Lab',
        instructor: 'Dr. Rania Khaled',
        type: 'Lab',
        color: Colors.primary,
      },
    ],
    Friday: [
      {
        id: '10',
        course: 'Project Management',
        code: 'CS-410',
        time: '09:00 - 10:30',
        location: 'Building A, Room 102',
        instructor: 'Dr. Karim Youssef',
        type: 'Lecture',
        color: Colors.accent,
      },
    ],
  };

  const getCurrentTimeClass = () => {
    // Mock current class indicator
    return '2';
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Weekly Schedule</Text>
          <Text style={styles.headerSubtitle}>Fall Semester 2024</Text>
        </View>
        <TouchableOpacity style={styles.calendarButton}>
          <Ionicons name="calendar-outline" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>

      {/* Day Selector */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.daySelectorContainer}
      >
        {days.map((day) => (
          <TouchableOpacity
            key={day}
            style={[
              styles.dayButton,
              selectedDay === day && styles.dayButtonActive,
            ]}
            onPress={() => setSelectedDay(day)}
          >
            <Text
              style={[
                styles.dayText,
                selectedDay === day && styles.dayTextActive,
              ]}
            >
              {day.slice(0, 3)}
            </Text>
            <Text
              style={[
                styles.dayFullText,
                selectedDay === day && styles.dayFullTextActive,
              ]}
            >
              {day}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Classes List */}
      <ScrollView style={styles.classesContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.classesHeader}>
          <Text style={styles.classesCount}>
            {scheduleData[selectedDay].length} classes
          </Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>View Week</Text>
          </TouchableOpacity>
        </View>

        {scheduleData[selectedDay].map((cls: any, index: number) => {
          const isCurrentClass = getCurrentTimeClass() === cls.id;
          
          return (
            <View
              key={cls.id}
              style={[
                styles.classCard,
                isCurrentClass && styles.classCardCurrent,
              ]}
            >
              {/* Time Column */}
              <View style={[styles.timeColumn, { borderLeftColor: cls.color }]}>
                <Text style={styles.timeText}>{cls.time.split(' - ')[0]}</Text>
                <Text style={styles.durationText}>
                  {cls.time.split(' - ')[1]}
                </Text>
              </View>

              {/* Class Info */}
              <View style={styles.classInfo}>
                <View style={styles.classHeader}>
                  <Text style={styles.courseCode}>{cls.code}</Text>
                  <View
                    style={[
                      styles.typeBadge,
                      { backgroundColor: cls.color + '20' },
                    ]}
                  >
                    <Text style={[styles.typeText, { color: cls.color }]}>
                      {cls.type}
                    </Text>
                  </View>
                </View>

                <Text style={styles.courseName}>{cls.course}</Text>

                <View style={styles.classDetails}>
                  <View style={styles.detailRow}>
                    <Ionicons
                      name="location-outline"
                      size={16}
                      color={Colors.textSecondary}
                    />
                    <Text style={styles.detailText}>{cls.location}</Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Ionicons
                      name="person-outline"
                      size={16}
                      color={Colors.textSecondary}
                    />
                    <Text style={styles.detailText}>{cls.instructor}</Text>
                  </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.classActions}>
                  <TouchableOpacity style={styles.actionButtonSmall}>
                    <Ionicons
                      name="book-outline"
                      size={18}
                      color={Colors.secondary}
                    />
                    <Text style={styles.actionButtonText}>Materials</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.actionButtonSmall}>
                    <Ionicons
                      name="mail-outline"
                      size={18}
                      color={Colors.secondary}
                    />
                    <Text style={styles.actionButtonText}>Contact</Text>
                  </TouchableOpacity>

                  {isCurrentClass && (
                    <TouchableOpacity style={[styles.actionButtonSmall, styles.checkInButton]}>
                      <Ionicons name="qr-code-outline" size={18} color={Colors.white} />
                      <Text style={styles.checkInText}>Check-in</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </View>
          );
        })}

        {/* No Classes Message */}
        {scheduleData[selectedDay].length === 0 && (
          <View style={styles.noClassesContainer}>
            <Ionicons name="today-outline" size={60} color={Colors.border} />
            <Text style={styles.noClassesText}>No classes scheduled</Text>
            <Text style={styles.noClassesSubtext}>Enjoy your free day!</Text>
          </View>
        )}

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>18</Text>
            <Text style={styles.statLabel}>Total Credits</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>6</Text>
            <Text style={styles.statLabel}>Courses</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>85%</Text>
            <Text style={styles.statLabel}>Attendance</Text>
          </View>
        </View>
      </ScrollView>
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
    backgroundColor: Colors.primary,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  calendarButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  daySelectorContainer: {
    backgroundColor: Colors.white,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dayButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginHorizontal: 6,
    borderRadius: 12,
    backgroundColor: Colors.background,
    alignItems: 'center',
    minWidth: 80,
  },
  dayButtonActive: {
    backgroundColor: Colors.primary,
  },
  dayText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  dayTextActive: {
    color: Colors.white,
  },
  dayFullText: {
    fontSize: 10,
    color: Colors.textSecondary,
    marginTop: 2,
    display: 'none',
  },
  dayFullTextActive: {
    color: 'rgba(255,255,255,0.8)',
    display: 'flex',
  },
  classesContainer: {
    flex: 1,
    padding: 20,
  },
  classesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  classesCount: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  viewAllText: {
    fontSize: 14,
    color: Colors.secondary,
    fontWeight: '600',
  },
  classCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  classCardCurrent: {
    borderWidth: 2,
    borderColor: Colors.accent,
    backgroundColor: Colors.accent + '08',
  },
  timeColumn: {
    width: 80,
    padding: 16,
    borderLeftWidth: 4,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  durationText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  classInfo: {
    flex: 1,
    padding: 16,
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  courseCode: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.secondary,
  },
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  courseName: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 10,
  },
  classDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginLeft: 6,
    flex: 1,
  },
  classActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButtonSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  actionButtonText: {
    fontSize: 12,
    color: Colors.secondary,
    fontWeight: '600',
    marginLeft: 6,
  },
  checkInButton: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  checkInText: {
    color: Colors.white,
  },
  noClassesContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  noClassesText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginTop: 16,
  },
  noClassesSubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    marginTop: 20,
    marginBottom: 40,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
});
