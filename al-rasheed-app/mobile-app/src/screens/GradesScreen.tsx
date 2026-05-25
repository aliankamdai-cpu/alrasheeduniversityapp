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

export default function GradesScreen({ navigation }: any) {
  const [selectedSemester, setSelectedSemester] = useState('Fall 2024');

  const semesters = ['Fall 2024', 'Spring 2024', 'Fall 2023', 'Spring 2023'];

  // Mock grades data
  const gradesData: any = {
    'Fall 2024': [
      {
        id: '1',
        course: 'Data Structures',
        code: 'CS-301',
        credits: 3,
        grade: 'A',
        points: 4.0,
        midterm: 85,
        final: 92,
        assignments: 95,
        attendance: 90,
        status: 'completed',
      },
      {
        id: '2',
        course: 'Database Systems',
        code: 'CS-305',
        credits: 4,
        grade: 'A-',
        points: 3.7,
        midterm: 88,
        final: 89,
        assignments: 92,
        attendance: 85,
        status: 'completed',
      },
      {
        id: '3',
        course: 'Software Engineering',
        code: 'CS-310',
        credits: 3,
        grade: 'B+',
        points: 3.3,
        midterm: 78,
        final: 85,
        assignments: 88,
        attendance: 95,
        status: 'completed',
      },
      {
        id: '4',
        course: 'Computer Networks',
        code: 'CS-315',
        credits: 3,
        grade: null,
        points: null,
        midterm: 82,
        final: null,
        assignments: 90,
        attendance: 88,
        status: 'in-progress',
      },
      {
        id: '5',
        course: 'Operating Systems',
        code: 'CS-308',
        credits: 3,
        grade: null,
        points: null,
        midterm: 75,
        final: null,
        assignments: 85,
        attendance: 92,
        status: 'in-progress',
      },
    ],
    'Spring 2024': [
      {
        id: '6',
        course: 'Algorithms',
        code: 'CS-202',
        credits: 3,
        grade: 'A',
        points: 4.0,
        midterm: 90,
        final: 94,
        assignments: 96,
        attendance: 95,
        status: 'completed',
      },
      {
        id: '7',
        course: 'Web Development',
        code: 'CS-220',
        credits: 3,
        grade: 'A-',
        points: 3.7,
        midterm: 85,
        final: 90,
        assignments: 93,
        attendance: 88,
        status: 'completed',
      },
      {
        id: '8',
        course: 'Discrete Math',
        code: 'MATH-201',
        credits: 3,
        grade: 'B+',
        points: 3.3,
        midterm: 80,
        final: 82,
        assignments: 85,
        attendance: 90,
        status: 'completed',
      },
    ],
  };

  const currentCourses = gradesData[selectedSemester]?.filter(
    (c: any) => c.status === 'in-progress'
  ) || [];
  
  const completedCourses = gradesData[selectedSemester]?.filter(
    (c: any) => c.status === 'completed'
  ) || [];

  const calculateGPA = (courses: any[]) => {
    const completed = courses.filter((c) => c.grade !== null);
    if (completed.length === 0) return 0;
    
    const totalPoints = completed.reduce(
      (sum, c) => sum + c.points * c.credits,
      0
    );
    const totalCredits = completed.reduce((sum, c) => sum + c.credits, 0);
    
    return (totalPoints / totalCredits).toFixed(2);
  };

  const getGradeColor = (grade: string | null) => {
    if (!grade) return Colors.textSecondary;
    if (grade.startsWith('A')) return Colors.success;
    if (grade.startsWith('B')) return Colors.secondary;
    if (grade.startsWith('C')) return Colors.warning;
    return Colors.error;
  };

  const semesterGPA = calculateGPA(gradesData[selectedSemester] || []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Academic Records</Text>
        <TouchableOpacity style={styles.downloadButton}>
          <Ionicons name="download-outline" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>

      {/* GPA Overview Card */}
      <View style={styles.gpaCard}>
        <View style={styles.gpaHeader}>
          <Text style={styles.gpaLabel}>Current GPA</Text>
          <View style={styles.semesterBadge}>
            <Text style={styles.semesterBadgeText}>{selectedSemester}</Text>
          </View>
        </View>
        
        <View style={styles.gpaContent}>
          <Text style={styles.gpaValue}>{semesterGPA}</Text>
          <View style={styles.gpaScale}>
            <View style={styles.gpaBar}>
              <View 
                style={[
                  styles.gpaFill, 
                  { width: `${(parseFloat(semesterGPA) / 4.0) * 100}%` }
                ]} 
              />
            </View>
            <Text style={styles.gpaMax}>/ 4.00</Text>
          </View>
        </View>

        <View style={styles.gpaStats}>
          <View style={styles.gpaStat}>
            <Text style={styles.gpaStatNumber}>
              {completedCourses.length}
            </Text>
            <Text style={styles.gpaStatLabel}>Completed</Text>
          </View>
          <View style={styles.gpaStatDivider} />
          <View style={styles.gpaStat}>
            <Text style={styles.gpaStatNumber}>
              {currentCourses.length}
            </Text>
            <Text style={styles.gpaStatLabel}>In Progress</Text>
          </View>
          <View style={styles.gpaStatDivider} />
          <View style={styles.gpaStat}>
            <Text style={styles.gpaStatNumber}>
              {completedCourses.reduce((sum, c) => sum + c.credits, 0)}
            </Text>
            <Text style={styles.gpaStatLabel}>Credits</Text>
          </View>
        </View>
      </View>

      {/* Semester Selector */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.semesterSelector}
      >
        {semesters.map((semester) => (
          <TouchableOpacity
            key={semester}
            style={[
              styles.semesterButton,
              selectedSemester === semester && styles.semesterButtonActive,
            ]}
            onPress={() => setSelectedSemester(semester)}
          >
            <Text
              style={[
                styles.semesterText,
                selectedSemester === semester && styles.semesterTextActive,
              ]}
            >
              {semester}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Courses List */}
      <ScrollView style={styles.coursesContainer} showsVerticalScrollIndicator={false}>
        {/* In Progress Section */}
        {currentCourses.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>In Progress</Text>
            {currentCourses.map((course: any) => (
              <View key={course.id} style={styles.courseCard}>
                <View style={styles.courseHeader}>
                  <View>
                    <Text style={styles.courseCode}>{course.code}</Text>
                    <Text style={styles.courseName}>{course.course}</Text>
                  </View>
                  <View style={[styles.statusBadge, styles.statusInProgress]}>
                    <Text style={styles.statusText}>In Progress</Text>
                  </View>
                </View>

                <View style={styles.gradesGrid}>
                  <View style={styles.gradeItem}>
                    <Text style={styles.gradeLabel}>Midterm</Text>
                    <Text style={styles.gradeValue}>{course.midterm}%</Text>
                  </View>
                  <View style={styles.gradeItem}>
                    <Text style={styles.gradeLabel}>Final</Text>
                    <Text style={styles.gradePlaceholder}>--</Text>
                  </View>
                  <View style={styles.gradeItem}>
                    <Text style={styles.gradeLabel}>Assignments</Text>
                    <Text style={styles.gradeValue}>{course.assignments}%</Text>
                  </View>
                  <View style={styles.gradeItem}>
                    <Text style={styles.gradeLabel}>Attendance</Text>
                    <Text style={styles.gradeValue}>{course.attendance}%</Text>
                  </View>
                </View>

                <TouchableOpacity style={styles.detailsButton}>
                  <Text style={styles.detailsButtonText}>View Details</Text>
                  <Ionicons name="chevron-forward" size={16} color={Colors.secondary} />
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}

        {/* Completed Section */}
        {completedCourses.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Completed</Text>
            {completedCourses.map((course: any) => (
              <View key={course.id} style={styles.courseCard}>
                <View style={styles.courseHeader}>
                  <View>
                    <Text style={styles.courseCode}>{course.code}</Text>
                    <Text style={styles.courseName}>{course.course}</Text>
                  </View>
                  <View style={[styles.gradeBadge, { backgroundColor: getGradeColor(course.grade) + '15' }]}>
                    <Text style={[styles.gradeBadgeText, { color: getGradeColor(course.grade) }]}>
                      {course.grade}
                    </Text>
                  </View>
                </View>

                <View style={styles.gradesGrid}>
                  <View style={styles.gradeItem}>
                    <Text style={styles.gradeLabel}>Midterm</Text>
                    <Text style={styles.gradeValue}>{course.midterm}%</Text>
                  </View>
                  <View style={styles.gradeItem}>
                    <Text style={styles.gradeLabel}>Final</Text>
                    <Text style={styles.gradeValue}>{course.final}%</Text>
                  </View>
                  <View style={styles.gradeItem}>
                    <Text style={styles.gradeLabel}>Assignments</Text>
                    <Text style={styles.gradeValue}>{course.assignments}%</Text>
                  </View>
                  <View style={styles.gradeItem}>
                    <Text style={styles.gradeLabel}>Credits</Text>
                    <Text style={styles.gradeValue}>{course.credits}</Text>
                  </View>
                </View>

                <View style={styles.cardFooter}>
                  <Text style={styles.pointsText}>
                    Grade Points: {course.points}
                  </Text>
                  <TouchableOpacity>
                    <Text style={styles.viewDetailsText}>View Breakdown</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </>
        )}

        {/* Academic Standing */}
        <View style={styles.standingCard}>
          <View style={styles.standingHeader}>
            <Ionicons name="shield-checkmark" size={24} color={Colors.success} />
            <Text style={styles.standingTitle}>Good Academic Standing</Text>
          </View>
          <Text style={styles.standingText}>
            You are maintaining a strong academic performance. Keep it up!
          </Text>
          <TouchableOpacity style={styles.transcriptButton}>
            <Ionicons name="document-text-outline" size={20} color={Colors.primary} />
            <Text style={styles.transcriptButtonText}>Download Official Transcript</Text>
          </TouchableOpacity>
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
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  downloadButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gpaCard: {
    margin: 20,
    marginTop: 10,
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  gpaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  gpaLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  semesterBadge: {
    backgroundColor: Colors.secondary + '20',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  semesterBadgeText: {
    fontSize: 12,
    color: Colors.secondary,
    fontWeight: '600',
  },
  gpaContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  gpaValue: {
    fontSize: 48,
    fontWeight: '700',
    color: Colors.primary,
    marginRight: 12,
  },
  gpaScale: {
    flex: 1,
  },
  gpaBar: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 6,
  },
  gpaFill: {
    height: '100%',
    backgroundColor: Colors.success,
    borderRadius: 4,
  },
  gpaMax: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'right',
  },
  gpaStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  gpaStat: {
    alignItems: 'center',
    flex: 1,
  },
  gpaStatNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  gpaStatLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  gpaStatDivider: {
    width: 1,
    backgroundColor: Colors.border,
  },
  semesterSelector: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  semesterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginHorizontal: 6,
    borderRadius: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  semesterButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  semesterText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  semesterTextActive: {
    color: Colors.white,
  },
  coursesContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 12,
    marginTop: 8,
  },
  courseCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  courseCode: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.secondary,
    marginBottom: 4,
  },
  courseName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusInProgress: {
    backgroundColor: Colors.accent + '20',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.accent,
  },
  gradeBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  gradeBadgeText: {
    fontSize: 16,
    fontWeight: '700',
  },
  gradesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  gradeItem: {
    alignItems: 'center',
  },
  gradeLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  gradeValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  gradePlaceholder: {
    fontSize: 14,
    color: Colors.border,
    fontWeight: '600',
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  detailsButtonText: {
    fontSize: 13,
    color: Colors.secondary,
    fontWeight: '600',
    marginRight: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  pointsText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  viewDetailsText: {
    fontSize: 12,
    color: Colors.secondary,
    fontWeight: '600',
  },
  standingCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
    marginTop: 20,
    borderWidth: 1,
    borderColor: Colors.success + '30',
  },
  standingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  standingTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.success,
    marginLeft: 12,
  },
  standingText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  transcriptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary + '10',
    padding: 14,
    borderRadius: 12,
  },
  transcriptButtonText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
    marginLeft: 8,
  },
});
