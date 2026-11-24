import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { Car } from './car.data';
import { CarsPage } from './cars.page';
import { CarDetailPage } from './car-detail.page';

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

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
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
});
