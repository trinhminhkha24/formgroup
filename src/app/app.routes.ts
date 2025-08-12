import { Routes } from '@angular/router';


export const routes: Routes = [
{
  path:'home',
  loadComponent: () => import('../app/page/home/home/home.component').then(m => m.HomeComponent)
},
{
  path:'upload',
  loadComponent: () => import('../app/page/upload/upload/upload.component').then(m => m.UploadComponent)
}
];
