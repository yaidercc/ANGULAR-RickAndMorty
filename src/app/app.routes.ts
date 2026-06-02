import { Routes } from '@angular/router';
import { Layout } from './layout/layout';

export const routes: Routes = [
    {
        path: '',
        component: Layout,
        children: [
            {
                path: 'characters',
                loadComponent: () =>import('./features/characters/pages/characters/characters')
            },
            {
                path: 'locations',
                loadComponent: () =>import('./features/locations/locations')
            },
            {
                path: "",
                redirectTo: "characters",
                pathMatch: 'full'
            }
        ]
    },
];
