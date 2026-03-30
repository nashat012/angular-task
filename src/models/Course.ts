interface Course {
    id: number;
    title: string;
    instructor: string;
    price: number;
    seats: number;
    imageUrl: string;
    categoryId: number;
    category: string;
}

export function createCourse(id: number, title: string, instructor: string, price: number, seats: number, imageUrl: string, categoryId: number, category: string): Course {
  return { id, title, instructor, price, seats, imageUrl, categoryId, category };
}

export default Course;
