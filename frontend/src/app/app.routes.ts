import { Routes } from '@angular/router';
import { ListComponent } from './list/list.component';
import { CreateComponent } from './create/create.component';
import { EditComponent } from './edit/edit.component';
import { DetailsComponent } from './details/details.component';

export const routes: Routes = [
{path:"list", component:ListComponent},
{path:"create", component:CreateComponent},
{path:"edit/:id", component:EditComponent},
{path:"details/:id", component:DetailsComponent},
{path:"", redirectTo:"list", pathMatch:"full"}// this path is very important

];
