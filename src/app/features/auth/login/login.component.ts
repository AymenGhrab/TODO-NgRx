import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import * as AuthActions from '../store/auth.actions';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private store = inject(Store);
  private router = inject(Router);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

submit() {
  console.log('SUBMIT CLICKED', this.form.value);

  if (this.form.invalid) {
    console.log('FORM INVALID');
    return;
  }

  const email = this.form.value.email!.trim();
  console.log('DISPATCH LOGIN', email);

  this.store.dispatch(AuthActions.login({ email }));

  console.log('NAVIGATE TO /tasks');
  this.router.navigateByUrl('/tasks');
}
}
