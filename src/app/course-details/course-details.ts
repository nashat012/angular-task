import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CoursesService } from '../services/courses.service';
import { PricePipe } from '../courses-component/price.pipe';

@Component({
  selector: 'app-course-details',
  imports: [RouterLink, PricePipe],
  templateUrl: './course-details.html',
  styleUrls: ['./course-details.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CourseDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly coursesService = inject(CoursesService);

  private readonly courseId = signal<number | null>(null);

  readonly course = computed(() => {
    const id = this.courseId();
    if (id === null) {
      return undefined;
    }

    return this.coursesService.getCourseByID(id);
  });

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.courseId.set(Number.isNaN(id) ? null : id);
  }
}
