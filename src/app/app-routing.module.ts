import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterComponent } from './Components/register/register.component';
import { GetallComponent } from './Components/getall/getall.component';

const routes: Routes = [

{ path: 'register/:id', component: RegisterComponent },
{path:'get',component:GetallComponent},
  { path: 'register', component: RegisterComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
