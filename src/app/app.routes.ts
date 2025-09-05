import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { BookDetailsComponent } from './book-details/book-details.component';
import { ContactComponent } from './contact/contact.component';

export const routes: Routes = [
    {path: '',redirectTo: '/login',pathMatch: 'full'},
    {path: 'login',component:LoginComponent},
    {path: 'home',component: HomeComponent},
    {path: 'book/:title',component: BookDetailsComponent},
    {path: 'contact',component: ContactComponent}
];
