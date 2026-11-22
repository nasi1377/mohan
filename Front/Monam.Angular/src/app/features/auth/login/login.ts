
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  username = '';
  password = '';
  message = '';

  onSubmit(): void {
    if (!this.username.trim() || !this.password.trim()) {
      this.message = 'لطفاً نام کاربری و رمز عبور را وارد کنید.';
      return;
    }

    this.message = 'اتصال به سرویس احراز هویت هنوز پیاده‌سازی نشده است.';
  }
}
