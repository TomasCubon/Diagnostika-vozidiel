import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { cars } from './car.data';

@Component({
  selector: 'app-cars-page',
  imports: [RouterLink],
  template: `
    <section class="cars-page">
      <div class="page-heading">
        <div>
          <p class="eyebrow">Garáž</p>
          <h1>Moje autá</h1>
          <p class="page-description">Prehľad vozidiel, servisu a dôležitých údajov.</p>
        </div>
        <span class="vehicle-count">{{ cars.length }} vozidlá</span>
      </div>

      <div class="car-grid">
        @for (car of cars; track car.id) {
          <a class="car-card" [routerLink]="['/auta', car.id]" [attr.aria-label]="'Detail vozidla ' + car.make + ' ' + car.model">
            <div class="car-image" [style.background-image]="'url(https://images.unsplash.com/' + car.image + '?auto=format&fit=crop&w=900&q=80)'">
              <span class="car-year">{{ car.year }}</span>
              <span class="car-status" [class.status-warning]="car.status !== 'V poriadku'">{{ car.status }}</span>
            </div>
            <div class="car-card-content">
              <div class="car-title-row">
                <div><p class="card-label">{{ car.make }}</p><h2>{{ car.model }}</h2></div>
                <span class="card-arrow" aria-hidden="true">↗</span>
              </div>
              <p class="car-spec">{{ car.engine }} <span>·</span> {{ car.fuel }}</p>
              <div class="car-summary">
                <div><span>Stav tachometra</span><strong>{{ car.mileage }}</strong></div>
                <div><span>Najbližší servis</span><strong>{{ car.nextService }}</strong></div>
              </div>
            </div>
          </a>
        }
      </div>
      <p class="sample-note"></p>
    </section>
  `
})
export class CarsPage {
  readonly cars = cars;
}
