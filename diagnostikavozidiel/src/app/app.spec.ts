import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Auth, User } from '@angular/fire/auth';
import { BehaviorSubject } from 'rxjs';
import { App } from './app';
import { routes } from './app.routes';
import { Car } from './car.data';
import { CarsPage } from './cars.page';
import { CarDetailPage } from './car-detail.page';
import { AuthService } from './auth.service';

const sampleCar: Car = {
  id: 'BMW',
  make: 'BMW',
  model: '330i',
  year: 2002,
  engine: '6-valcový 3.0L',
  fuel: 'Benzín',
  transmission: '6-stupňová automatická prevodovka',
  mileage: '330 000 km',
  plate: 'ZA-123AB',
  color: 'Čierna',
  image: '/images/bmw-330i-e46.jpg',
  status: 'Búrané',
  nextService: '10.12.2026',
  totalCosts: '3200 €',
  serviceCount: 3,
  vin: 'WBA00000000000001',
  lastService: '9.2.2026',
  recentActivity: []
};

const authUser = new BehaviorSubject<User | null>(null);
const authServiceMock = {
  user$: authUser.asObservable(),
  logout: jasmine.createSpy('logout').and.resolveTo()
};
const firebaseAuthMock = {
  authStateReady: () => Promise.resolve(),
  currentUser: { uid: 'test-user' }
};

describe('App', () => {
  beforeEach(async () => {
    authUser.next(null);
    authServiceMock.logout.calls.reset();
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: authServiceMock },
        { provide: Auth, useValue: firebaseAuthMock }
      ],
    }).compileComponents();
  });

  afterEach(() => TestBed.inject(HttpTestingController).verify());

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

  it('should show the signed-in account menu instead of login actions', () => {
    authUser.next({ email: 'admin@example.com', displayName: null } as User);
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.profile-menu')?.textContent).toContain('admin@example.com');
    expect(compiled.querySelector('.profile-logout')?.textContent).toContain('Odhlásiť sa');
    expect(compiled.querySelector('.header-actions')?.textContent).not.toContain('Prihlásenie');
  });

  it('should list three cars on the cars page', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/auta', CarsPage);
    TestBed.inject(HttpTestingController)
      .expectOne('/api/cars')
      .flush([sampleCar, { ...sampleCar, id: 'GOLF;' }, { ...sampleCar, id: 'AUDI' }]);
    harness.fixture.detectChanges();
    expect(harness.routeNativeElement?.querySelectorAll('.car-card').length).toBe(3);
  });

  it('should show car details after opening a car', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/auta/BMW', CarDetailPage);
    TestBed.inject(HttpTestingController).expectOne('/api/cars/BMW').flush(sampleCar);
    harness.fixture.detectChanges();
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('BMW 330i');
    expect(harness.routeNativeElement?.textContent).toContain('Servisná história');
  });

  it('should save and display a new service record', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/auta/BMW', CarDetailPage);
    TestBed.inject(HttpTestingController).expectOne('/api/cars/BMW').flush(sampleCar);
    harness.fixture.detectChanges();
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    const inputs = harness.routeNativeElement?.querySelectorAll('input');
    const nameInput = inputs?.[0] as HTMLInputElement;
    const dateInput = inputs?.[1] as HTMLInputElement;
    const costInput = inputs?.[2] as HTMLInputElement;
    nameInput.value = 'Výmena oleja';
    nameInput.dispatchEvent(new Event('input', { bubbles: true }));
    dateInput.value = '2026-12-15';
    dateInput.dispatchEvent(new Event('input', { bubbles: true }));
    costInput.value = '80 €';
    costInput.dispatchEvent(new Event('input', { bubbles: true }));
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    const form = harness.routeNativeElement?.querySelector('form');
    form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await harness.fixture.whenStable();
    harness.fixture.detectChanges();

    const request = TestBed.inject(HttpTestingController).expectOne('/api/cars/BMW/service-records');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      name: 'Výmena oleja',
      date: '2026-12-15',
      cost: '80 €'
    });
    request.flush({
      ...sampleCar,
      serviceCount: 1,
      recentActivity: [{ name: 'Výmena oleja', date: '2026-12-15', cost: '80 €' }]
    });
    harness.fixture.detectChanges();

    expect(harness.routeNativeElement?.textContent).toContain('Výmena oleja');
    expect(harness.routeNativeElement?.textContent).toContain('1 záznamov');
  });
});
