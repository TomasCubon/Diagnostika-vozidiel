import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Car } from './car.data';
import { CarsService } from './cars.service';

@Component({
  selector: 'app-car-detail-page',
  imports: [FormsModule, RouterLink],
  template: `
    @if (loading) {
      <p class="api-message" role="status">Načítavam vozidlo…</p>
    } @else if (error) {
      <p class="api-message api-error" role="alert">{{ error }}</p>
    } @else if (car; as selectedCar) {
      <section class="car-detail">
        <a class="back-link" routerLink="/auta"><span aria-hidden="true">←</span> Späť na moje autá</a>

        <div class="detail-heading">
          <div>
            <p class="eyebrow">{{ selectedCar.year }} · {{ selectedCar.plate }}</p>
            <h1>{{ selectedCar.make }} {{ selectedCar.model }}</h1>
            <p class="page-description">{{ selectedCar.engine }} · {{ selectedCar.transmission }}</p>
          </div>
          <span class="car-status" [class.status-warning]="selectedCar.status !== 'V poriadku'">{{ selectedCar.status }}</span>
        </div>

        <div class="detail-layout">
          <div class="detail-main">
            <div class="detail-photo" [style.background-image]="'url(' + selectedCar.image + ')'"></div>

            <section class="detail-section">
              <div class="section-title"><div><p class="eyebrow">Údaje o vozidle</p><h2>Základné informácie</h2></div></div>
              <div class="spec-grid">
                <div><span>Rok výroby</span><strong>{{ selectedCar.year }}</strong></div>
                <div><span>Motor</span><strong>{{ selectedCar.engine }}</strong></div>
                <div><span>Palivo</span><strong>{{ selectedCar.fuel }}</strong></div>
                <div><span>Prevodovka</span><strong>{{ selectedCar.transmission }}</strong></div>
                <div><span>Stav tachometra</span><strong>{{ selectedCar.mileage }}</strong></div>
                <div><span>Farba</span><strong>{{ selectedCar.color }}</strong></div>
                <div><span>ŠPZ</span><strong>{{ selectedCar.plate }}</strong></div>
                <div><span>VIN</span><strong>{{ selectedCar.vin }}</strong></div>
              </div>
            </section>

            <section class="detail-section">
              <div class="section-title">
                <div><p class="eyebrow">Záznamy</p><h2>Servisná história</h2></div>
                <span class="vehicle-count">{{ selectedCar.serviceCount }} záznamov</span>
              </div>
              <div class="activity-list">
                @for (activity of selectedCar.recentActivity; track $index) {
                  <div class="activity-row">
                    <span class="activity-icon" aria-hidden="true">✓</span>
                    <div class="activity-info"><strong>{{ activity.name }}</strong><span>{{ activity.date }}</span></div>
                    <strong class="activity-cost">{{ activity.cost }}</strong>
                  </div>
                }
              </div>

              <details class="service-entry">
                <summary>+ Pridať servisný záznam</summary>
                <form class="service-form" (ngSubmit)="addServiceRecord(selectedCar)">
                  <label>
                    Servisná práca
                    <input
                      type="text"
                      name="serviceName"
                      [(ngModel)]="serviceName"
                      maxlength="200"
                      required
                      placeholder="Napr. Výmena oleja"
                    />
                  </label>
                  <label>
                    Dátum
                    <input type="date" name="serviceDate" [(ngModel)]="serviceDate" required />
                  </label>
                  <label>
                    Cena
                    <input
                      type="text"
                      name="serviceCost"
                      [(ngModel)]="serviceCost"
                      maxlength="40"
                      required
                      placeholder="Napr. 80 €"
                    />
                  </label>
                  <button class="button button-primary" type="submit" [disabled]="savingService">
                    {{ savingService ? 'Ukladám…' : 'Uložiť záznam' }}
                  </button>
                </form>
                @if (serviceError) {
                  <p class="api-message api-error" role="alert">{{ serviceError }}</p>
                }
              </details>
            </section>
          </div>

          <aside class="detail-sidebar" aria-label="Súhrn vozidla">
            <div class="summary-card">
              <p class="card-label">Najbližší servis</p>
              <strong>{{ selectedCar.nextService }}</strong>
              <span>podľa servisného plánu</span>
            </div>
            <div class="summary-card">
              <p class="card-label">Náklady na servis</p>
              <strong>{{ selectedCar.totalCosts }}</strong>
              <span>evidované spolu</span>
            </div>
            <div class="summary-card">
              <p class="card-label">Posledný servis</p>
              <strong class="summary-date">{{ selectedCar.lastService }}</strong>
              <span>{{ selectedCar.serviceCount }} servisných záznamov</span>
            </div>
          </aside>
        </div>
        <p class="sample-note"></p>
      </section>
    } @else {
      <section class="not-found">
        <p class="eyebrow">Vozidlo sa nenašlo</p>
        <h1>Toto auto tu nie je.</h1>
        <a class="button button-primary" routerLink="/auta">Späť na moje autá</a>
      </section>
    }
  `
})
export class CarDetailPage implements OnInit {
  private readonly carsService = inject(CarsService);
  private readonly route = inject(ActivatedRoute);
  car: Car | undefined;
  loading = true;
  error: string | null = null;
  serviceName = '';
  serviceDate = '';
  serviceCost = '';
  savingService = false;
  serviceError: string | null = null;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.loading = false;
      return;
    }

    this.carsService.getCar(id).subscribe({
      next: (car) => {
        this.car = car;
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        if (error.status === 404) {
          this.car = undefined;
        } else {
          this.error =
            error.status === 0
              ? 'Backend nie je dostupný. Spustite FastAPI server a skúste to znova.'
              : 'Detail vozidla sa nepodarilo načítať.';
        }
      }
    });
  }

  addServiceRecord(car: Car): void {
    this.serviceError = null;
    this.savingService = true;

    this.carsService
      .addServiceRecord(car.id, {
        name: this.serviceName.trim(),
        date: this.serviceDate,
        cost: this.serviceCost.trim()
      })
      .subscribe({
        next: (updatedCar) => {
          this.car = updatedCar;
          this.serviceName = '';
          this.serviceDate = '';
          this.serviceCost = '';
          this.savingService = false;
        },
        error: (error: HttpErrorResponse) => {
          this.serviceError =
            error.status === 0
              ? 'Backend nie je dostupný. Skúste to znova.'
              : error.status === 401 || error.status === 403
                ? 'Na pridanie záznamu nemáte oprávnenie.'
                : 'Servisný záznam sa nepodarilo uložiť.';
          this.savingService = false;
        }
      });
  }
}
