import { Component, input } from '@angular/core';
import { FormField, type FieldTree } from '@angular/forms/signals';
import { Delivery } from '../form.model';

@Component({
  selector: 'app-items-step',
  imports: [FormField],
  template: `
    <section class="step-panel" aria-labelledby="items-title">
      <div class="title-row">
        <div>
          <h2 id="items-title">Schritt 3: Inhalt</h2>
          <p class="lead">Fuege ein oder mehrere Versandobjekte hinzu.</p>
        </div>
        <button type="button" class="add-item" (click)="addItem()">+ Item</button>
      </div>

      @if (
        itemsField()().touched() && itemsField()().invalid() && itemsField()().value().length === 0
      ) {
        <small class="error">Mindestens ein Item ist erforderlich.</small>
      }

      <div class="stack">
        @for (item of itemsField()().value(); track $index; let index = $index) {
          <article class="item-card">
            <header>
              <h3>Item {{ index + 1 }}</h3>
              <button
                type="button"
                class="remove-item"
                [disabled]="itemsField()().value().length <= 1"
                (click)="removeItem(index)"
              >
                Entfernen
              </button>
            </header>

            <div class="field-grid">
              <label>
                Bezeichnung
                <input
                  [formField]="itemField(index).name"
                  placeholder="Laptop"
                  autocomplete="off"
                />
                @if (itemField(index).name().touched() && itemField(index).name().invalid()) {
                  <small class="error">Bitte Namen eingeben.</small>
                }
              </label>

              <label>
                Kategorie
                <select [formField]="itemField(index).category">
                  @for (category of categories; track category) {
                    <option [value]="category">{{ category }}</option>
                  }
                </select>
              </label>

              <label>
                Gewicht (kg)
                <input
                  [formField]="itemField(index).weight"
                  type="number"
                  step="0.1"
                  inputmode="decimal"
                  placeholder="1.2"
                />
                @if (itemField(index).weight().touched() && itemField(index).weight().invalid()) {
                  <small class="error">Mindestens 0.1 kg eingeben.</small>
                }
              </label>
            </div>
          </article>
        }
      </div>
    </section>
  `,
})
export class ItemsStepComponent {
  readonly itemsField = input.required<FieldTree<Delivery['items']>>();
  protected readonly categories = ['Dokument', 'Elektronik', 'Kleidung', 'Sonstiges'] as const;

  protected addItem(): void {
    this.itemsField()().value.update((items: Delivery['items']) => [
      ...items,
      {
        name: '',
        category: 'Dokument',
        weight: 0.5,
      },
    ]);
  }

  protected removeItem(index: number): void {
    this.itemsField()().value.update((items: Delivery['items']) =>
      items.filter((_, itemIndex) => itemIndex !== index),
    );
    this.itemsField()().markAsTouched();
  }

  protected itemField(index: number): FieldTree<Delivery['items'][number]> {
    return this.itemsField()[index] as FieldTree<Delivery['items'][number]>;
  }
}
