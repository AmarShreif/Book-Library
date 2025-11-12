import { Routes } from '@angular/router';


export const routes: Routes = [
  { path: '', redirectTo: 'Home', pathMatch: 'full' },

  // كل صفحة تستخدم loadComponent
  { 
    path: 'Home', 
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent), 
    title: 'Home' 
  },
  { 
    path: 'all Book', 
    loadComponent: () => import('./components/allbook/allbook.component').then(m => m.AllbookComponent), 
    title: 'AllBook' 
  },
  { 
    path: 'Authors', 
    loadComponent: () => import('./components/authors/authors.component').then(m => m.AuthorsComponent), 
    title: 'Authors' 
  },
  { 
    path: 'Collections', 
    loadComponent: () => import('./components/collections/collections.component').then(m => m.CollectionsComponent), 
    title: 'Collections' 
  },
  { 
    path: 'Details/:id', 
    loadComponent: () => import('./components/details/details.component').then(m => m.DetailsComponent), 
    title: 'Details' 
  },
  { 
    path: 'authorsBook/:id', 
    loadComponent: () => import('./components/authors-book/authors-book.component').then(m => m.AuthorsBookComponent), 
    title: 'Authors Book' 
  },
  { 
    path: 'detailsBook/:id', 
    loadComponent: () => import('./components/details/details.component').then(m => m.DetailsComponent), 
    title: 'DetailsBook' 
  },
  { 
    path: '**', 
    loadComponent: () => import('./components/notfond/notfond.component').then(m => m.NotfondComponent), 
    title: 'NotFond' 
  }
];
