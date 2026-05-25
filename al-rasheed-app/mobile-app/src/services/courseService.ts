import { api, ApiResponse, PaginatedResponse } from './api';

export interface Course {
  id: number;
  code: string;
  name: string;
  description?: string;
  credits: number;
  department: string;
  instructor_name: string;
  schedule: string;
  location: string;
  capacity: number;
  enrolled: number;
  available_seats: number;
  prerequisites?: string[];
  semester: string;
}

export interface Enrollment {
  id: number;
  course_id: number;
  student_id: number;
  status: 'enrolled' | 'waitlisted' | 'completed' | 'dropped';
  grade?: number;
  enrolled_at: string;
}

class CourseService {
  async getCourses(params?: { page?: number; limit?: number; department?: string }): Promise<PaginatedResponse<Course>> {
    const response = await api.get<PaginatedResponse<Course>>('/courses', { params });
    return response.data;
  }

  async getCourseById(id: number): Promise<Course> {
    const response = await api.get<ApiResponse<Course>>(`/courses/${id}`);
    return response.data.data;
  }

  async enrollInCourse(courseId: number): Promise<Enrollment> {
    const response = await api.post<ApiResponse<Enrollment>>(`/courses/${courseId}/enroll`);
    return response.data.data;
  }

  async dropCourse(courseId: number): Promise<void> {
    await api.delete(`/courses/${courseId}/enroll`);
  }

  async getMyCourses(): Promise<Course[]> {
    const response = await api.get<ApiResponse<Course[]>>('/courses/my-courses');
    return response.data.data;
  }
}

export const courseService = new CourseService();
