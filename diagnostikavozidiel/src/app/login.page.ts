import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div style="max-width: 400px; margin: 4rem auto; padding: 2rem; border-radius: 12px; background: #18181b; color: #f4f4f5; border: 1px solid #27272a;">
      <h2 style="margin-top: 0;">{{ isRegister() ? 'Registrácia' : 'Prihlásenie' }}</h2>
      <p style="color: #a1a1aa; font-size: 0.9rem;">Diagnostika vozidiel</p>

      <form (ngSubmit)="submit()" style="display: flex; flex-direction: column; gap: 1rem; margin-top: 1.5rem;">
        <div>
          <label style="display: block; margin-bottom: 0.4rem; font-size: 0.85rem;">E-mail</label>
          <input
            type="email"
            [(ngModel)]="email"
            name="email"
            required
            placeholder="meno@domena.sk"
            style="width: 100%; padding: 0.6rem; border-radius: 6px; border: 1px solid #3f3f46; background: #09090b; color: white; box-sizing: border-box;"
          />
        </div>

        <div>
          <label style="display: block; margin-bottom: 0.4rem; font-size: 0.85rem;">Heslo (min. 6 znakov)</label>
          <input
            type="password"
            [(ngModel)]="password"
            name="password"
            required
            minlength="6"
            placeholder="••••••••"
            style="width: 100%; padding: 0.6rem; border-radius: 6px; border: 1px solid #3f3f46; background: #09090b; color: white; box-sizing: border-box;"
          />
        </div>

        @if (error()) {
          <div style="color: #f87171; font-size: 0.85rem; background: #450a0a; padding: 0.6rem; border-radius: 6px;">
            {{ error() }}
          </div>
        }

        <button
          type="submit"
          [disabled]="loading()"
          style="padding: 0.7rem; border-radius: 6px; border: none; background: #2563eb; color: white; font-weight: 600; cursor: pointer;"
        >
          {{ loading() ? 'Spracúvam...' : (isRegister() ? 'Vytvoriť účet' : 'Prihlásiť sa') }}
        </button>
      </form>

      <button
        type="button"
        (click)="isRegister.set(!isRegister()); error.set('')"
        style="margin-top: 1rem; background: none; border: none; color: #60a5fa; cursor: pointer; padding: 0; font-size: 0.85rem;"
      >
        {{ isRegister() ? 'Už máš účet? Prihlás sa' : 'Nemáš účet? Zaregistruj sa' }}
      </button>
    </div>
  `
})
export class LoginPage {
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  email = '';
  password = '';
  isRegister = signal(this.route.snapshot.queryParamMap.get('mode') === 'register');
  loading = signal(false);
  error = signal('');

  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      this.isRegister.set(params.get('mode') === 'register');
      this.error.set('');
    });
  }

  async submit() {
    this.error.set('');
    this.loading.set(true);
    try {
      if (this.isRegister()) {
        await this.authService.register(this.email, this.password);
      } else {
        await this.authService.login(this.email, this.password);
      }
      await this.router.navigate(['/auta']);
    } catch (err: any) {
      this.error.set(err?.message || 'Prihlásenie zlyhalo. Skontroluj údaje.');
    } finally {
      this.loading.set(false);
    }
  }
}