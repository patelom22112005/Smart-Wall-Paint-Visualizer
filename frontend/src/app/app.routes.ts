import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Upload } from './pages/upload/upload';
import { Visualizer } from './pages/visualizer/visualizer';
import { SavedDesigns } from './pages/saved-designs/saved-designs';
import { Admin } from './pages/admin/admin';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'upload', component: Upload },
  { path: 'visualizer', component: Visualizer },
  { path: 'saved-designs', component: SavedDesigns },
  { path: 'admin', component: Admin }
];