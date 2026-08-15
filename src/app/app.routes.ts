import { Routes } from '@angular/router';
import { CatalogComponent } from './pages/catalog/catalog.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { VideoDetailComponent } from './pages/video-detail/video-detail.component';

export const routes: Routes = [
  { path: '', component: CatalogComponent },
  { path: 'videos', component: CatalogComponent },
  { path: 'videos/:id', component: VideoDetailComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegisterComponent },
  { path: '**', redirectTo: '' }
];
