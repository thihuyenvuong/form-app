// src/app/app.ts
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SummaryComponent } from './summary/summary';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, SummaryComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  form = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    age: new FormControl('', [Validators.required, Validators.min(1)]),
    birthDate: new FormControl('', [Validators.required, this.noFutureDate])
  });
  noFutureDate(control: AbstractControl) {
  const inputDate = new Date(control.value);
  const today = new Date();
  // Clear time portion for comparison

  inputDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  return inputDate > today ? { futureDate: true } : null;
}

  submitted = false;
  formData: any;

  onSubmit() {
    if (this.form.valid) {
      this.submitted = true;
      this.formData = this.form.value;
    }
  }
}
