import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { CarsPage } from './cars.page';
import { CarDetailPage } from './car-detail.page';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should show login and registration actions', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.header-actions')?.textContent).toContain('Prihlásenie');
    expect(compiled.querySelector('.header-actions')?.textContent).toContain('Registrácia');
  });

  it('should list three cars on the cars page', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/auta', CarsPage);
    expect(harness.routeNativeElement?.querySelectorAll('.car-card').length).toBe(3);
  });

  it('should show car details after opening a car', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/auta/bmw-320d', CarDetailPage);
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('BMW 320d');
    expect(harness.routeNativeElement?.textContent).toContain('Servisná história');
  });
});
