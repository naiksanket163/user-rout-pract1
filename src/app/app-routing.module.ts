import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { UserDashComponent } from "./shared/component/user-dash/user-dash.component";
import { UserFormComponent } from "./shared/component/user-form/user-form.component";
import { UserDetailsComponent } from "./shared/component/user-details/user-details.component";


const routes : Routes = [
    {
        path : 'user',
        component : UserDashComponent
    },
    {
        path : '',
        redirectTo : 'user',
        pathMatch : 'full'
    },
    {
        path : 'user/adduser',
        component : UserFormComponent
    },
    {
        path : 'user/:userId',
        component : UserDetailsComponent
    },
    {
        path : 'user/:userId/edit',
        component : UserFormComponent
    }
];


@NgModule({
    imports : [RouterModule.forRoot(routes)],
    exports  : [RouterModule]
})

export class AppRoutingModule {}