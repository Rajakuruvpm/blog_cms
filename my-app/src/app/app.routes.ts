import { Routes } from '@angular/router';
import { App } from './app';
import { LoginPage } from './login-page/login-page';
import { Home } from './home/home';

export const routes: Routes = [{ path: '', component: LoginPage },  
  { path: 'home', component: Home } ];
