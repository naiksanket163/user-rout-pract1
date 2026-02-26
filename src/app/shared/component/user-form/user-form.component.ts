import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { IUser } from '../../models/user';
import { UsersService } from '../../services/users.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SnackbarService } from '../../services/snackbar.service';
import { UtilityService } from '../../services/utility.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss'],
})
export class UserFormComponent implements OnInit {
  userId!: string;

  userObj!: IUser;

  isInEditMode: boolean = false;

  constructor(
    private _userservice: UsersService,
    private _router: Router,
    private _routes: ActivatedRoute,
    private _snackbar: SnackbarService,
    private _utilityser: UtilityService,
  ) {}

  usersForm!: FormGroup;

  ngOnInit(): void {
    this.createForm();
    this.onAddSkill();
    this.addressControl();
    this.patchData();
  }

  onUpdate() {
    if (this.usersForm.valid) {
      let Updated_Obj: IUser = {
        ...this.usersForm.getRawValue(),
        userId: this.userId,
      };
      this._userservice.updateUser(Updated_Obj).subscribe({
        next: (data) => {
          console.log(data);
          this._router.navigate(['user']);
          this._snackbar.openSnackBar(
            `The user with id ${data.userId} is Updated successfully !!!`,
          );
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }

  patchData() {
    this.userId = this._routes.snapshot.paramMap.get('userId')!;
    if (this.userId) {
      this._userservice.fetchSingleId(this.userId).subscribe({
        next: (data) => {
          this.isInEditMode = true;
          this.usersForm.patchValue({ ...data, skills: [] });
          this._utilityser.patchValueInForm(data.skills, this.skillsArr);
        },
      });
    }
  }

  createForm() {
    this.usersForm = new FormGroup({
      userName: new FormControl(null, [Validators.required]),
      userRole: new FormControl(null, [Validators.required]),
      experienceYears: new FormControl('1 to 5 years'),
      profileDescription: new FormControl(null, [Validators.required]),
      profileImage: new FormControl(null, [Validators.required]),
      isActive: new FormControl(true, [Validators.required]),
      skills: new FormArray([]),
      isAddSame: new FormControl({ value: false, disabled: true }),
      address: new FormGroup({
        current: new FormGroup({
          country: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          city: new FormControl(null, [Validators.required]),
          zipcode: new FormControl(null, [Validators.required]),
        }),
        permanent: new FormGroup({
          country: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          city: new FormControl(null, [Validators.required]),
          zipcode: new FormControl(null, [Validators.required]),
        }),
      }),
    });
  }

  addressControl() {
    this.controls['address'].get('current')?.valueChanges.subscribe((res) => {
      if (this.controls['address'].get('current')?.valid) {
        this.controls['isAddSame'].enable({ emitEvent: false });
      } else {
        this.controls['isAddSame'].disable({ emitEvent: false });
        this.controls['isAddSame'].reset();
      }
    });

    this.controls['isAddSame'].valueChanges.subscribe((res) => {
      if (res) {
        let currentAdd = this.controls['address'].get('current')?.value;
        this.controls['address'].get('permanent')?.patchValue(currentAdd);
        this.controls['address']
          .get('permanent')
          ?.disable({ emitEvent: false });
      } else {
        this.controls['address'].get('permanent')?.enable({ emitEvent: false });
        this.controls['address'].get('permanent')?.reset();
      }
    });
  }

  get currentAdd() {
    return this.usersForm.get('address.current') as FormGroup;
  }

  get permanentAdd() {
    return this.usersForm.get('address.permanent') as FormGroup;
  }

  get controls() {
    return this.usersForm.controls;
  }

  get skillsArr() {
    return this.usersForm.get('skills') as FormArray;
  }

  onRemove(i: number) {
    this.skillsArr.removeAt(i);
  }

  onAddSkill() {
    let control = new FormControl(null, [Validators.required]);
    this.skillsArr.push(control);
  }

  SetSkills(skillsArr: string[]) {
    this.skillsArr.clear();

    skillsArr.forEach((s) => {
      this.skillsArr.push(new FormControl(s));
    });
  }

  onUsersAdd() {
    console.log(this.usersForm);

    if (this.usersForm.valid) {
      let users_Obj: IUser = {
        ...this.usersForm.getRawValue(),
        userId: Date.now().toString(),
      };
      console.log(users_Obj);

      this._userservice.createUser(users_Obj).subscribe({
        next: (data) => {
          console.log(data);
          this._router.navigate(['user']);
          this._snackbar.openSnackBar(
            `The user with id ${data.userId} is added successfully !!!`,
          );
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }
}
