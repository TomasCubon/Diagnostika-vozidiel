import { Routes } from '@angular/router';
import { HomePage } from './home.page';
import { CarsPage } from './cars.page';
import { CarDetailPage } from './car-detail.page';
import { LoginPage } from './login.page';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'CarOS | Domov' },
  { path: 'login', component: LoginPage, title: 'CarOS | Prihlásenie' },
  { path: 'auta', component: CarsPage, title: 'CarOS | Moje autá', canActivate: [authGuard] },
  { path: 'auta/:id', component: CarDetailPage, title: 'CarOS | Detail vozidla', canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];