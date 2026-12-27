import { Routes } from '@angular/router';
import { Profile } from './profile/profile.component';
import { Register } from './register/register';
import { Signup } from './signup/signup';
import { Home } from './home/home';
import { Pagenotfound } from './pagenotfound/pagenotfound';
import { ProfileRouting } from './profile-routing/profile-routing';
import { UserDynamicRouting } from './user-dynamic-routing/user-dynamic-routing';
import { RouteLazyLoading } from './route-lazy-loading/route-lazy-loading';

export const routes: Routes = [
    // { path: 'admin', component: RouteLazyLoading},
    { path: 'admin', loadComponent:()=> import('./route-lazy-loading/route-lazy-loading').then((com) => com.RouteLazyLoading)}, /* This is lazy routing  */
    { path: 'user/:id/:name', component: UserDynamicRouting},
    { path: 'profile-routing', component: ProfileRouting, data: {name: 'Harish Semwal'}},
    { path: 'profile', component: Profile },
    { path: 'register', component: Register },
    { path: 'signup', loadComponent: ()=> import('./signup/signup').then((com) => com.Signup) },
    { path: 'home', component: Home },
    { path: '**', component: Pagenotfound}
];
