import { AsyncPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-root',
  imports: [AsyncPipe, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly logoutError = signal('');

  async logout(menu: HTMLDetailsElement): Promise<void> {
    this.logoutError.set('');
    try {
      await this.auth.logout();
    } catch {
      this.logoutError.set('Odhlásenie sa nepodarilo. Skúste to znova.');
      return;
    }

    menu.open = false;
    await this.router.navigateByUrl('/login');
  }
}
