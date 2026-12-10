import { Routes } from '@angular/router';
import { LandingComponent } from './landing/landing.component';

export const routes: Routes = [
  { path: '', component: LandingComponent, title: 'DogoSoft | Gestión, punto de venta y tienda online' },
  { path: '**', redirectTo: '' }
];
