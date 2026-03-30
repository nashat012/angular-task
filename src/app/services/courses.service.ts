import { Injectable } from '@angular/core';
import Course from '../../models/Course';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {
  private readonly courses: Course[] = [
    {
      id: 1,
      title: 'Introduction to Angular',
      instructor: 'John Doe',
      price: 90,
      seats: 5,
      imageUrl: 'https://foundr.com/wp-content/uploads/2021/09/Best-online-course-platforms.png',
      categoryId: 1,
      category: 'Web Development'
    },
    {
      id: 2,
      title: 'Advanced TypeScript',
      instructor: 'Jane Smith',
      price: 150,
      seats: 6,
      imageUrl: 'https://foundr.com/wp-content/uploads/2021/09/Best-online-course-platforms.png',
      categoryId: 2,
      category: 'Programming Languages'
    },
    {
      id: 3,
      title: 'Full-Stack Development with Node.js',
      instructor: 'Alice Johnson',
      price: 200,
      seats: 4,
      imageUrl: 'https://foundr.com/wp-content/uploads/2021/09/Best-online-course-platforms.png',
      categoryId: 1,
      category: 'Web Development'
    },
    {
      id: 4,
      title: 'React for Beginners',
      instructor: 'Bob Brown',
      price: 90,
      seats: 35,
      imageUrl: 'https://foundr.com/wp-content/uploads/2021/09/Best-online-course-platforms.png',
      categoryId: 2,
      category: 'Programming Languages'
    },
    {
      id: 5,
      title: 'Python Programming',
      instructor: 'Charlie Davis',
      price: 80,
      seats: 40,
      imageUrl: 'https://foundr.com/wp-content/uploads/2021/09/Best-online-course-platforms.png',
      categoryId: 3,
      category: 'Data Science'
    }
  ];

  getCoursesByCatID(catID: number): Course[] {
    if (catID === 0) {
      return this.courses;
    }

    return this.courses.filter((course) => course.categoryId === catID);
  }

  getCourseByID(courseID: number): Course | undefined {
    return this.courses.find((course) => course.id === courseID);
  }
}
