import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/services/auth.service';
import { jwtDecode } from 'jwt-decode';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
@Component({
  imports: [ReactiveFormsModule, RouterLink, TranslatePipe],
  selector: 'app-login',
  styleUrl: './login.component.css',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder)
  private readonly router = inject(Router)
  private readonly authService = inject(AuthService)
  private readonly translate = inject(TranslateService)

  errorMsg: string = ''

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)]],
    password: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d).+$/)]],
  })

  submitlogin() {
    if (this.loginForm.valid) {
      this.errorMsg = ''

      this.authService.signIn(this.loginForm.value).subscribe({
        next: (res) => {
          console.log(res);
          if (res.message == 'success') {
                localStorage.setItem('ecommToken', res.token);
                localStorage.setItem('ecommUser', JSON.stringify(res.user));
                localStorage.setItem('userId', jwtDecode<any>(res.token).id)
                this.authService.isLgeed.set(true)
            this.router.navigate(['/home'])
          }
        },
        error: (err) => {
          console.log(err);
          this.errorMsg = err.error?.message || this.translate.instant('AUTH.GENERIC_ERROR')
        }
      })
    }
    else {
      this.loginForm.markAllAsTouched()
    }
  }

  toggleEye(passwordElement: any) {
  if (passwordElement.type == 'password') {
    passwordElement.type = 'text'
  } else {
    passwordElement.type = 'password'
  }
}
}
