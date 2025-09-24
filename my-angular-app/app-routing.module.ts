import { NgModule } from '@angular/core';
    import { RouterModule, Routes } from '@angular/router';
    import { MyComponent } from './src/app/my-component.component';

    const routes: Routes = [
      { path: '', component: MyComponent }, // Default route
      { path: '**', redirectTo: '' } // Wildcard route for unmatched paths
    ];

    @NgModule({
      imports: [RouterModule.forRoot(routes)],
      exports: [RouterModule]
    })
    export class AppRoutingModule { }