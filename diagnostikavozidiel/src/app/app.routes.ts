import { Routes } from '@angular/router';
import { HomePage } from './home.page';
import { CarsPage } from './cars.page';
import { CarDetailPage } from './car-detail.page';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'CarOS | Domov' },
  { path: 'auta', component: CarsPage, title: 'CarOS | Moje autá' },
  { path: 'auta/:id', component: CarDetailPage, title: 'CarOS | Detail vozidla' },
  { path: '**', redirectTo: '' }
];
