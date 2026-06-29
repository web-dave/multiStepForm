import { Component, input } from '@angular/core';
import { FormField, type FieldTree } from '@angular/forms/signals';
import { Delivery } from '../form.model';

@Component({
  selector: 'app-from-step',
  imports: [FormField],
  template: `
    <section class="step-panel" aria-labelledby="from-title">
      <h2 id="from-title">Schritt 1: Absender</h2>
      <p class="lead">Von wo wird das Paket verschickt?</p>

      <div class="field-grid">
        <label>
          Name
          <input [formField]="fromField().name" placeholder="Max Mustermann" autocomplete="name" />
          @if (fromField().name().touched() && fromField().name().invalid()) {
            <small class="error">Bitte den Namen eingeben.</small>
          }
        </label>

        <label>
          Strasse
          <input
            [formField]="fromField().streetname"
            placeholder="Musterstr. 10"
            autocomplete="street-address"
          />
          @if (fromField().streetname().touched() && fromField().streetname().invalid()) {
            <small class="error">Bitte die Strasse eingeben.</small>
          }
        </label>

        <label>
          PLZ
          <input
            [formField]="fromField().zip"
            type="number"
            inputmode="numeric"
            placeholder="10115"
            autocomplete="postal-code"
          />
          @if (fromField().zip().touched() && fromField().zip().invalid()) {
            <small class="error">Bitte eine gueltige PLZ eingeben.</small>
          }
        </label>

        <label>
          Stadt
          <input
            [formField]="fromField().city"
            placeholder="Berlin"
            autocomplete="address-level2"
          />
          @if (fromField().city().touched() && fromField().city().invalid()) {
            <small class="error">Bitte die Stadt eingeben.</small>
          }
        </label>
      </div>
    </section>
  `,
})
export class FromStepComponent {
  readonly fromField = input.required<FieldTree<Delivery['from']>>();
}
