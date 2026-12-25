import { Routes } from '@angular/router';
import { Profile } from './profile/profile.component';
import { Register } from './register/register';
import { Signup } from './signup/signup';
import { Home } from './home/home';

export const routes: Routes = [
    { path: 'profile', component: Profile },
    { path: 'register', component: Register },
    { path: 'signup', component: Signup },
    { path: 'home', component: Home },
];
