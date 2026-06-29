import { Component, input } from '@angular/core';
import { FormField, type FieldTree } from '@angular/forms/signals';
import { Delivery } from '../form.model';

@Component({
  selector: 'app-to-step',
  imports: [FormField],
  template: `
    <section class="step-panel" aria-labelledby="to-title">
      <h2 id="to-title">Schritt 2: Empfaenger</h2>
      <p class="lead">Wohin soll das Paket geliefert werden?</p>

      <div class="field-grid">
        <label>
          Name
          <input [formField]="toField().name" placeholder="Erika Musterfrau" autocomplete="name" />
          @if (toField().name().touched() && toField().name().invalid()) {
            <small class="error">Bitte den Namen eingeben.</small>
          }
        </label>

        <label>
          Strasse
          <input
            [formField]="toField().streetname"
            placeholder="Beispielweg 5"
            autocomplete="street-address"
          />
          @if (toField().streetname().touched() && toField().streetname().invalid()) {
            <small class="error">Bitte die Strasse eingeben.</small>
          }
        </label>

        <label>
          PLZ
          <input
            [formField]="toField().zip"
            type="number"
            inputmode="numeric"
            placeholder="20095"
            autocomplete="postal-code"
          />
          @if (toField().zip().touched() && toField().zip().invalid()) {
            <small class="error">Bitte eine gueltige PLZ eingeben.</small>
          }
        </label>

        <label>
          Stadt
          <input [formField]="toField().city" placeholder="Hamburg" autocomplete="address-level2" />
          @if (toField().city().touched() && toField().city().invalid()) {
            <small class="error">Bitte die Stadt eingeben.</small>
          }
        </label>
      </div>
    </section>
  `,
})
export class ToStepComponent {
  readonly toField = input.required<FieldTree<Delivery['to']>>();
}
