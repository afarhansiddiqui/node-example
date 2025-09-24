import { NgModule } from '@angular/core';
    import { RouterModule, Routes } from '@angular/router';
    import { FormsModule } from '@angular/forms';
    import { MyComponent } from '../app/my-component.component';

    const routes: Routes = [
      { path: '', component: MyComponent }, // Default route
      { path: '**', redirectTo: '' } // Wildcard route for unmatched paths
    ];

    @NgModule({
      imports: [RouterModule.forRoot(routes),FormsModule],
      exports: [RouterModule]
    })
    export class AppRoutingModule {
      //protected readonly title = signal('my-angular-app');
     }