import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';


@Component({
  imports: [ReactiveFormsModule, TranslatePipe],
  selector: 'app-register',
  styleUrl: './register.component.css',
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder)
  private readonly router = inject(Router)

registerForm = this.fb.group({
  name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
  email: ['', [Validators.required, Validators.email, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)]],
  password: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d).+$/)]],
  rePassword: ['', Validators.required],
  phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]]
}, { validators: [this.checkPassword] })

  submitRegister(){
    if(this.registerForm.valid){
      console.log(this.registerForm.value);
      this.router.navigate(['/home'])
    }
    else{
      this.registerForm.markAllAsTouched()
    }
  }

  checkPassword(group: AbstractControl): object| null{
    let password = group.get('password')?.value
    let rePassword = group.get('rePassword')?.value

    if(password !== rePassword && group.get('rePassword')?.touched){
      group.get('rePassword')?.setErrors({mismatch:true})
      return {mismatch:true}
    }
else{
      return null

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

