import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { MusicComponent } from './music-component/music-component';
import { AboutComponent } from './about-component/about-component';

export const routes: Routes = [
    { path: '', component: HomeComponent},
    { path: 'home', component: HomeComponent},
    { path: 'music', component: MusicComponent},
    { path: 'about', component: AboutComponent}
];