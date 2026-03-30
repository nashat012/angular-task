import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import Course from '../../models/Course';
import Category from '../../models/Category';
import { FormsModule } from '@angular/forms';
import { PricePipe } from './price.pipe';
import { DisableAfterClickDirective } from '../directives/disable-after-click.directive';
import { CoursesService } from '../services/courses.service';
import { CategoriesService } from '../services/categories.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-courses-component',
  imports: [FormsModule, PricePipe, DisableAfterClickDirective, RouterLink],
  templateUrl: './courses-component.html',
  styleUrls: ['./courses-component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CoursesComponent {
  private readonly coursesService = inject(CoursesService);
  private readonly categoriesService = inject(CategoriesService);

  categories: Category[] = this.categoriesService.getAllCategories();
  selectedCategoryId = 0;

  getFilteredCourses(): Course[] {
    // ngModel binds select value as string, so ensure number
    const catId = Number(this.selectedCategoryId);
    return this.coursesService.getCoursesByCatID(catId);
  }

  enrollInCourse(course: Course): void {
    if (course.seats > 0) {
      course.seats--;
    } else {
      alert('Sorry, this course is full.');
    }
  }
}
