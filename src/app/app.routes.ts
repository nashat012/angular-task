import { Routes } from '@angular/router';
import { CoursesComponent } from './courses-component/courses-component';
import { HomeComponent } from './home/home';
import { AboutComponent } from './about/about';
import { ContactComponent } from './contact/contact';
import { CourseDetailsComponent } from './course-details/course-details';
import { NotFoundComponent } from './not-found/not-found';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'about',
        component: AboutComponent
    },
    {
        path: 'contact',
        component: ContactComponent
    },
    {
        path: 'courses',
        component: CoursesComponent
    },
    {
        path: 'course/:id',
        component: CourseDetailsComponent
    },
    {
        path: '**',
        component: NotFoundComponent
    }
];
