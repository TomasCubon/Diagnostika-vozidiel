import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  template: `
    <section class="hero" id="domov">
      <div class="hero-copy">
        <p class="eyebrow">Digitálna servisná knižka</p>
        <h1>Všetko o aute<br />na jednom mieste.</h1>
        <p class="hero-description">
          Sleduj servis, náklady a diagnostiku bez chaosu. CarOS ti pomôže mať auto
          pod kontrolou a jednoducho si udržať prehľad o všetkom dôležitom.
        </p>

        <div class="hero-actions">
          <a class="button button-primary" routerLink="/auta">Pozrieť moje autá</a>
          <a class="button button-secondary" routerLink="/funkcie">Pozrieť funkcie</a>
        </div>

        <ul class="mini-stats" aria-label="Prehľad aplikácie">
          <li><strong>Vozidlá</strong><span>všetky údaje pokope</span></li>
          <li><strong>Servis</strong><span>história a náklady</span></li>
          <li><strong>Diagnostika</strong><span>technický stav auta</span></li>
        </ul>
      </div>

      <div class="hero-panel" aria-label="Ukážka prehľadu vozidla">
        <div class="panel-header">
          <span class="dot dot-green"></span><span class="dot"></span><span class="dot"></span>
        </div>
        <div class="panel-body">
          <div class="panel-card panel-card-main">
            <p class="card-label">Vozidlo</p>
            <h2>BMW 330i</h2>
            <div class="status-line">
              <span class="status-pill">Búrané</span>
              <span class="status-meta">3 servisné udalosti</span>
            </div>
          </div>
          <div class="panel-grid">
            <div class="panel-card small">
              <p class="card-label">Náklady</p><strong>640 €</strong><span>tento mesiac</span>
            </div>
            <div class="panel-card small">
              <p class="card-label">Najbližší servis</p><strong>5 900 km</strong><span>odporúčaná údržba</span>
            </div>
          </div>
          <div class="panel-list">
            <div class="list-row"><span>Výmena oleja</span><span>12. 02.</span></div>
            <div class="list-row"><span>Kontrola bŕzd</span><span>18. 07.</span></div>
            <div class="list-row"><span>OBD kontrola</span><span>03. 11.</span></div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class HomePage {}
