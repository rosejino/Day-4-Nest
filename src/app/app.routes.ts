import { Routes } from '@angular/router';
import { Card } from './Pages/card/card';
import { SingleListview } from './single-listview/single-listview';
import { Home } from './Pages/home/home';
import { Contact } from './Pages/contact/contact';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'card', component: Card },
    { path: 'single-listview/:titleid', component: SingleListview },
    { path: 'contact', component: Contact }
];
