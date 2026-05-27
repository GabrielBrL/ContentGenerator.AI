import { provideHttpClient } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { provideRouter, RouterModule, Routes } from '@angular/router';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: []
})
export class AppRoutingModule { }
