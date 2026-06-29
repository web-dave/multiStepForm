import { Component, input, output } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Delivery, EditableFormStep } from '../form.model';

@Component({
  selector: 'app-summary-step',
  imports: [CurrencyPipe, DecimalPipe],
  template: `
    <section class="summary" aria-labelledby="summary-title">
      <h2 id="summary-title">Schritt 5: Zusammenfassung</h2>
      <p>Kontrolliere alle Angaben und springe bei Bedarf direkt zum Bearbeiten zurueck.</p>

      <section class="summary-card">
        <header>
          <h3>Absender</h3>
          <button type="button" (click)="editStep.emit('from')">Bearbeiten</button>
        </header>
        <p>{{ delivery().from.name }}</p>
        <p>
          {{ delivery().from.streetname }}, {{ delivery().from.zip }} {{ delivery().from.city }}
        </p>
        <small [class.invalid]="!stepValidity().from"
          >Status: {{ stepValidity().from ? 'ok' : 'fehlt' }}</small
        >
      </section>

      <section class="summary-card">
        <header>
          <h3>Empfaenger</h3>
          <button type="button" (click)="editStep.emit('to')">Bearbeiten</button>
        </header>
        <p>{{ delivery().to.name }}</p>
        <p>{{ delivery().to.streetname }}, {{ delivery().to.zip }} {{ delivery().to.city }}</p>
        <small [class.invalid]="!stepValidity().to"
          >Status: {{ stepValidity().to ? 'ok' : 'fehlt' }}</small
        >
      </section>

      <section class="summary-card">
        <header>
          <h3>Inhalt</h3>
          <button type="button" (click)="editStep.emit('items')">Bearbeiten</button>
        </header>

        <ul>
          @for (item of delivery().items; track $index) {
            <li>{{ item.name }} - {{ item.category }} - {{ item.weight | number: '1.1-1' }} kg</li>
          }
        </ul>

        <small [class.invalid]="!stepValidity().items"
          >Status: {{ stepValidity().items ? 'ok' : 'fehlt' }}</small
        >
      </section>

      <section class="summary-card">
        <header>
          <h3>Service</h3>
          <button type="button" (click)="editStep.emit('service')">Bearbeiten</button>
        </header>
        <p>{{ delivery().service.name }}</p>
        <p>{{ delivery().service.price | currency: 'EUR' : 'symbol' : '1.2-2' : 'de-DE' }}</p>
        <small [class.invalid]="!stepValidity().service"
          >Status: {{ stepValidity().service ? 'ok' : 'fehlt' }}</small
        >
      </section>

      <section class="totals">
        <h3>Gesamt</h3>
        <p>Items: {{ delivery().items.length }}</p>
        <p>Gesamtgewicht: {{ totalWeight() | number: '1.1-1' }} kg</p>
      </section>
    </section>
  `,
})
export class SummaryStepComponent {
  readonly delivery = input.required<Delivery>();
  readonly totalWeight = input.required<number>();
  readonly stepValidity = input.required<Record<EditableFormStep, boolean>>();
  readonly editStep = output<EditableFormStep>();
}
