import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Validators, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  submitted = false;
  loginForm: FormGroup;
  pass='^[a-zA-Z0-9]{6,10}$';
  
  constructor(private formBuilder: FormBuilder, private router: Router) {
    this.loginForm = this.formBuilder.group({
      username: ['', Validators.required], // Required field
      password: ['', [Validators.required,Validators.pattern(this.pass)]] // Min length 6
    });
  }

  // Getter for easy form access
  get f() {
    return this.loginForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    // If form is invalid, stop execution
    if (this.loginForm.invalid) {
      return;
    }

    this.router.navigate(['/home']); // Redirect to home
  }
}
