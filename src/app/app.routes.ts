/*
 * File: app.routes.ts
* Author: Lovas Viktor
* Copyright: 2026, Lovas Viktor
* Group: Szoft II-E
* Date: 2026-12-08
* Github: https://github.com/LoViki
* Licenc: MIT
*/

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