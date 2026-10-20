import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Car, cars } from './car.data';

@Component({
  selector: 'app-car-detail-page',
  imports: [RouterLink],
  template: `
    @if (car; as selectedCar) {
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
            <div class="detail-photo" [style.background-image]="'url(https://images.unsplash.com/' + selectedCar.image + '?auto=format&fit=crop&w=1400&q=85)'"></div>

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
                @for (activity of selectedCar.recentActivity; track activity.name) {
                  <div class="activity-row">
                    <span class="activity-icon" aria-hidden="true">✓</span>
                    <div class="activity-info"><strong>{{ activity.name }}</strong><span>{{ activity.date }}</span></div>
                    <strong class="activity-cost">{{ activity.cost }}</strong>
                  </div>
                }
              </div>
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
export class CarDetailPage {
  readonly car: Car | undefined;

  constructor(private readonly route: ActivatedRoute) {
    this.car = cars.find((item) => item.id === this.route.snapshot.paramMap.get('id'));
  }
}
