import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { ActivatedRoute, Router } from '@angular/router';
import { IUser } from '../../models/user';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackbarService } from '../../services/snackbar.service';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { filter, switchMap } from 'rxjs';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss']
})
export class UserDetailsComponent implements OnInit {


  userObj! : IUser

  userId! : string

  constructor(
    private _userservice : UsersService,
    private _routes : ActivatedRoute,
    private _matdialog : MatDialog,
    private _snackbar : SnackbarService,
    private _router : Router
  ) { }

  ngOnInit(): void {
    this.fetchSingledata()
  }

  onRemove(){
    let matconfig = new MatDialogConfig();
    matconfig.width = '600px'
    matconfig.data  = `Are you sure you want to remove with id ${this.userId}`
     this._matdialog.open(GetConfirmComponent,matconfig)
     .afterClosed().pipe(
      filter(Boolean),
      switchMap(() => {
        return this._userservice.removeUser(this.userId)
      })
     )
     .subscribe({
      next  :data => {
        console.log(data);  
        this._router.navigate(['user'])
        this._snackbar.openSnackBar(`The user with id ${this.userId} is removed successfully !!!`)
      },
      error : err => {
        console.log(err);   
      }
     })

  }


  fetchSingledata(){
    this.userId = this._routes.snapshot.paramMap.get('userId')!
    if(this.userId){
      this._userservice.fetchSingleId(this.userId).subscribe({
        next : data => {
          console.log(data);
          this.userObj = data
          
        },
        error : err => {
          console.log(err);
          
        }
      })
    }
  }

}
