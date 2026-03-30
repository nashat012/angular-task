import { Injectable } from '@angular/core';
import Category from '../../models/Category';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {
  private readonly categories: Category[] = [
    { id: 1, name: 'Web Development' },
    { id: 2, name: 'Programming Languages' },
    { id: 3, name: 'Data Science' }
  ];

  getAllCategories(): Category[] {
    return this.categories;
  }
}
