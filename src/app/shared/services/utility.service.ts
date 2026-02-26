import { Injectable } from '@angular/core';
import { FormArray, FormControl, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class UtilityService {

  constructor() { }

  patchValueInForm(dataArr : Array<any>, formArray:FormArray){
    formArray.clear()
    dataArr.forEach(date => {
      let control = new FormControl(date,[Validators.required]);
      formArray.push(control)
    })
  }
}
