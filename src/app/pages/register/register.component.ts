import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  isSubmitting = false;
  errorMessage = '';
  successMessage = '';

  readonly registerForm = this.formBuilder.nonNullable.group({
    carne: ['', [Validators.required, Validators.pattern(/^\d{4}-\d{2}-\d{5}$/)]],
    estudiante: ['', [Validators.required, Validators.minLength(3)]],
    correo: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.pattern(/^\d+$/), Validators.minLength(4)]]
  });

  submit(): void {
    this.registerForm.markAllAsTouched();

    if (this.registerForm.invalid || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.authService.register(this.registerForm.getRawValue()).subscribe({
      next: () => {
        this.successMessage = 'Registro completado. Ahora puedes iniciar sesion.';
        this.isSubmitting = false;
        setTimeout(() => this.router.navigate(['/login']), 700);
      },
      error: (error) => {
        this.errorMessage = error?.error?.mensaje ?? 'No se pudo completar el registro. Verifica los datos.';
        this.isSubmitting = false;
      }
    });
  }

  hasError(controlName: keyof typeof this.registerForm.controls, errorName: string): boolean {
    const control = this.registerForm.controls[controlName];
    return control.touched && control.hasError(errorName);
  }
}
