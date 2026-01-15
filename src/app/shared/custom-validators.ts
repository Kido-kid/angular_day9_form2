import { AbstractControl, ValidationErrors } from '@angular/forms';

export class CustomValidators {
  static required(control: AbstractControl): ValidationErrors | null {
    const value = control.value?.trim();
    return value ? null : { required: true };
  }

  static minLength(length: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value || '';
      return value.length >= length ? null : { minLength: { requiredLength: length, actualLength: value.length } };
    };
  }

  static email(control: AbstractControl): ValidationErrors | null {
    const value = control.value || '';
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value) ? null : { email: true };
  }

  static capitalizeAll(control: AbstractControl): ValidationErrors | null {
    const value = control.value || '';
    if (!value) return null;

    const uppercased = value.toUpperCase();
    if (value !== uppercased) {
      control.setValue(uppercased, { emitEvent: false });
    }
    return null;
  }

  static phoneNumber(control: AbstractControl): ValidationErrors | null {
    const value = control.value || '';
    const regex = /^[0-9]{10}$/;
    return regex.test(value) ? null : { phoneNumber: true };
  }

  static strongPassword(control: AbstractControl): ValidationErrors | null {
    const value = control.value || ''; 
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/; 
    return regex.test(value) ? null : { strongPassword: true }; 
  }
}
