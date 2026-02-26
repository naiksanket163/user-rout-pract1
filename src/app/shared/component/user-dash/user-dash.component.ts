import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { IUser } from '../../models/user';

@Component({
  selector: 'app-user-dash',
  templateUrl: './user-dash.component.html',
  styleUrls: ['./user-dash.component.scss']
})
export class UserDashComponent implements OnInit {

  usersArr : Array<IUser> = []

  constructor(
    private _userservice : UsersService
  ) { }

  ngOnInit(): void {
    this.getData()
  }


  getData(){
    this._userservice.fetchData()
    .subscribe({
      next : data => {
        console.log(data);
        this.usersArr = data
      },
      error  : err => {
        console.log(err);
        
      }
    })
  }

  TrackById(index : number, user : IUser){
    return user.userId
  }

}
