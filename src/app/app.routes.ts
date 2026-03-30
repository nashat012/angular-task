import { Routes } from '@angular/router';
import { CoursesComponent } from './courses-component/courses-component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/courses',
        pathMatch: 'full'
    },
    {
        path: 'courses',
        component: CoursesComponent
    }
];
