import { Component, input } from '@angular/core';
import { FormField, type FieldTree } from '@angular/forms/signals';
import { Delivery } from '../form.model';

@Component({
  selector: 'app-service-step',
  imports: [FormField],
  template: `
    <section class="step-panel" aria-labelledby="service-title">
      <h2 id="service-title">Schritt 4: Service</h2>
      <p class="lead">Waehle die Versandart und den Preis.</p>

      <div class="field-grid">
        <label>
          Service Name
          <input [formField]="serviceField().name" placeholder="Express 24h" autocomplete="off" />
          @if (serviceField().name().touched() && serviceField().name().invalid()) {
            <small class="error">Bitte eine Versandart eingeben.</small>
          }
        </label>

        <label>
          Preis (EUR)
          <input
            [formField]="serviceField().price"
            type="number"
            step="0.5"
            inputmode="decimal"
            placeholder="14.90"
          />
          @if (serviceField().price().touched() && serviceField().price().invalid()) {
            <small class="error">Der Preis muss mindestens 1 EUR betragen.</small>
          }
        </label>
      </div>
    </section>
  `,
})
export class ServiceStepComponent {
  readonly serviceField = input.required<FieldTree<Delivery['service']>>();
}
