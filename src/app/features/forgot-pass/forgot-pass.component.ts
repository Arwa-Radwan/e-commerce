import { AuthService } from './../../core/auth/services/auth.service';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';


@Component({
  imports: [ReactiveFormsModule, RouterLink, TranslatePipe],
  selector: 'app-forgot-pass',
  templateUrl: './forgot-pass.component.html',
})
export class ForgotPassComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly translate = inject(TranslateService);

  currentStep = signal(1);
  errorMsg = signal('');
  isLoading = signal(false);

  // email
  emailForm = this.fb.group({
    email: ['', [Validators.required, Validators.email, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)]],
  });

  // otp
  otpForm = this.fb.group({
    resetCode: ['', [Validators.required]],
  });

  // reset password
  resetForm = this.fb.group({
    newPassword: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d).+$/)]],
    rePassword: ['', [Validators.required]],
  });

  submitEmail(): void {
    if (this.emailForm.invalid || this.isLoading()) {
      this.emailForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMsg.set('');

    this.authService.forgotPassword(this.emailForm.value).subscribe({
      next: (res) => {
        console.log(res);
        this.isLoading.set(false);
        this.currentStep.set(2);
      },
      error: (err) => {
        console.log(err);
        this.isLoading.set(false);
        this.errorMsg.set(err.error?.message || this.translate.instant('AUTH.GENERIC_ERROR'));
      },
    });
  }

  submitOtp(): void {
    if (this.otpForm.invalid) {
      this.otpForm.markAllAsTouched();
      return;
    }

    this.errorMsg.set('');
    const payload = { resetCode: this.otpForm.get('resetCode')?.value?.trim() };

    this.authService.verifyResetCode(payload).subscribe({
      next: (res) => {
        console.log(res);
        this.currentStep.set(3);
      },
      error: (err) => {
        console.log(err);
        this.errorMsg.set(err.error?.message || this.translate.instant('AUTH.GENERIC_ERROR'));
      },
    });
  }

  submitNewPassword(): void {
    if (this.resetForm.invalid) {
      this.resetForm.markAllAsTouched();
      return;
    }

    if (this.resetForm.value.newPassword !== this.resetForm.value.rePassword) {
      this.errorMsg.set(this.translate.instant('AUTH.PASSWORD_MISMATCH'));
      return;
    }

    this.errorMsg.set('');
    const payload = {
      email: this.emailForm.get('email')?.value,
      newPassword: this.resetForm.get('newPassword')?.value,
    };

    this.authService.resetPassword(payload).subscribe({
      next: (res) => {
        console.log(res);
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.log(err);
        this.errorMsg.set(err.error?.message || this.translate.instant('AUTH.GENERIC_ERROR'));
      },
    });
  }

  toggleEye(passwordElement: any) {
    if (passwordElement.type == 'password') {
      passwordElement.type = 'text';
    } else {
      passwordElement.type = 'password';
    }
  }
}
