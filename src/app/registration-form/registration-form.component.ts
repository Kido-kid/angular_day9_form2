import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CustomValidators } from '../shared/custom-validators';

@Component({
  selector: 'app-registration-form',
  imports: [ReactiveFormsModule],
  templateUrl: './registration-form.component.html',
  styleUrl: './registration-form.component.scss'
})
export class RegistrationFormComponent {

  private fb  = inject(FormBuilder)

  regForm: FormGroup = this.fb.group({
    firstName:  ['',[CustomValidators.required,CustomValidators.minLength(2),CustomValidators.capitalizeAll]],
    lastName: ['',CustomValidators.required,CustomValidators.capitalizeAll],
    email: ['',[CustomValidators.required,CustomValidators.email]],
    password: ['',[CustomValidators.required,CustomValidators.strongPassword]],
    address: ['',[CustomValidators.required,CustomValidators.capitalizeAll]],
    city: ['',[CustomValidators.required,CustomValidators.capitalizeAll]],
    state: ['',[CustomValidators.required,CustomValidators.capitalizeAll]],
    contactNumber: ['',[CustomValidators.required,CustomValidators.phoneNumber]]
  });

  capitalize(controlName: string): void { 
    const control = this.regForm.get(controlName); 
    if (control) { 
      const value = control.value || ''; 
      control.setValue(value.toUpperCase(), { emitEvent: false }); } }

  onSubmit(): void{
    if(this.regForm.valid){
      console.log(this.regForm.value);
      this.regForm.reset();
    }else{
      Object.values(this.regForm.controls).forEach(control => control.markAsTouched());
    }
  }

}
