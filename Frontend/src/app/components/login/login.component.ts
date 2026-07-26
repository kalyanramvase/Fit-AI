import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  registerForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  isRegisterMode = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  toggleMode(): void {
    this.isRegisterMode = !this.isRegisterMode;
    this.errorMessage = '';
    this.successMessage = '';
    this.loginForm.reset();
    this.registerForm.reset();
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      const { email, password } = this.loginForm.value;

      // For demo purposes - replace with actual API call
      setTimeout(() => {
        if (email === 'demo@fitness.com' && password === 'password') {
          this.authService.loginDemo(email, 'Demo User');
          // Always go to sport selection after login
          this.router.navigate(['/select-sport']);
        } else {
          // Check registered users in localStorage
          const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
          const user = registeredUsers.find((u: any) => u.email === email && u.password === password);
          if (user) {
            this.authService.loginDemo(user.email, user.name);
            this.router.navigate(['/select-sport']);
          } else {
            this.errorMessage = 'Invalid email or password';
          }
        }
        this.isLoading = false;
      }, 1000);
    } else {
      this.markFormGroupTouched(this.loginForm);
    }
  }

  onRegister(): void {
    if (this.registerForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';

      const { name, email, password } = this.registerForm.value;

      setTimeout(() => {
        // Store registered user in localStorage (demo — replace with API)
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const exists = registeredUsers.some((u: any) => u.email === email);

        if (exists) {
          this.errorMessage = 'An account with this email already exists. Please sign in.';
        } else {
          registeredUsers.push({ name, email, password });
          localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));

          this.successMessage = 'Account created successfully! Redirecting...';

          // Auto-login and redirect after short delay
          setTimeout(() => {
            this.authService.loginDemo(email, name);
            this.router.navigate(['/select-sport']);
          }, 1500);
        }
        this.isLoading = false;
      }, 1200);
    } else {
      this.markFormGroupTouched(this.registerForm);
    }
  }

  private passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { mismatch: true };
    }
    return null;
  }

  private markFormGroupTouched(form: FormGroup): void {
    Object.keys(form.controls).forEach(key => {
      form.get(key)?.markAsTouched();
    });
  }

  // Login form getters
  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }

  // Register form getters
  get regName() { return this.registerForm.get('name'); }
  get regEmail() { return this.registerForm.get('email'); }
  get regPassword() { return this.registerForm.get('password'); }
  get regConfirm() { return this.registerForm.get('confirmPassword'); }
}
