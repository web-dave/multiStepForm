import { Component, computed, signal } from '@angular/core';
import { applyEach, form, FormRoot, max, min, required, submit } from '@angular/forms/signals';
import { Delivery, DeliveryItem, EditableFormStep, FormStep } from './form.model';
import { FromStepComponent } from './steps/from-step.component';
import { ItemsStepComponent } from './steps/items-step.component';
import { ServiceStepComponent } from './steps/service-step.component';
import { SummaryStepComponent } from './steps/summary-step.component';
import { ToStepComponent } from './steps/to-step.component';

const FORM_STEPS: FormStep[] = ['from', 'to', 'items', 'service', 'summary'];

@Component({
  selector: 'app-root',
  imports: [
    FromStepComponent,
    ToStepComponent,
    ItemsStepComponent,
    ServiceStepComponent,
    SummaryStepComponent,
    FormRoot,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = 'Express Versand';
  protected readonly steps = FORM_STEPS;
  protected readonly stepLabelById: Record<FormStep, string> = {
    from: 'Absender',
    to: 'Empfaenger',
    items: 'Inhalt',
    service: 'Service',
    summary: 'Zusammenfassung',
  };

  protected readonly deliveryModel = signal<Delivery>({
    from: {
      name: '',
      streetname: '',
      zip: 0,
      city: '',
    },
    to: {
      name: '',
      streetname: '',
      zip: 0,
      city: '',
    },
    items: [this.createEmptyItem()],
    service: {
      name: '',
      price: 0,
    },
  });

  protected readonly deliveryForm = form(this.deliveryModel, (path) => {
    required(path.from.name);
    required(path.from.streetname);
    required(path.from.city);
    min(path.from.zip, 1000);
    max(path.from.zip, 99999);

    required(path.to.name);
    required(path.to.streetname);
    required(path.to.city);
    min(path.to.zip, 1000);
    max(path.to.zip, 99999);

    required(path.items);
    applyEach(path.items, (item) => {
      required(item.name);
      required(item.category);
      min(item.weight, 0.1);
    });

    required(path.service.name);
    min(path.service.price, 1);
  });

  protected readonly activeStepIndex = signal(0);
  protected readonly furthestStepIndex = signal(0);
  protected readonly activeStep = computed(() => this.steps[this.activeStepIndex()]);

  protected readonly totalWeight = computed(() =>
    this.deliveryForm
      .items()
      .value()
      .reduce((sum, item) => sum + item.weight, 0),
  );

  protected readonly isFirstStep = computed(() => this.activeStepIndex() === 0);
  protected readonly isSummaryStep = computed(() => this.activeStep() === 'summary');

  protected goToPreviousStep(): void {
    if (this.activeStepIndex() === 0) {
      return;
    }

    this.activeStepIndex.update((current) => current - 1);
  }

  protected goToNextStep(): void {
    const currentStep = this.activeStep();

    if (currentStep === 'summary') {
      return;
    }

    const field = this.fieldForStep(currentStep);
    field().markAsTouched();

    if (field().invalid()) {
      return;
    }

    const nextIndex = Math.min(this.steps.length - 1, this.activeStepIndex() + 1);
    this.activeStepIndex.set(nextIndex);
    this.furthestStepIndex.update((current) => Math.max(current, nextIndex));
  }

  protected submitCurrentStep(): void {
    this.goToNextStep();
  }

  protected jumpToStep(step: EditableFormStep): void {
    const index = this.steps.indexOf(step);

    if (index <= this.furthestStepIndex()) {
      this.activeStepIndex.set(index);
    }
  }

  protected openStepFromNavigation(index: number): void {
    if (this.canOpenStep(index)) {
      this.activeStepIndex.set(index);
    }
  }

  protected canOpenStep(index: number): boolean {
    const summaryIndex = this.steps.length - 1;
    if (index === summaryIndex) {
      return this.furthestStepIndex() >= summaryIndex - 1;
    }

    return index <= this.furthestStepIndex();
  }

  protected isStepValid(step: EditableFormStep): boolean {
    return this.fieldForStep(step)().valid();
  }

  private fieldForStep(step: EditableFormStep) {
    switch (step) {
      case 'from':
        return this.deliveryForm.from;
      case 'to':
        return this.deliveryForm.to;
      case 'items':
        return this.deliveryForm.items;
      case 'service':
        return this.deliveryForm.service;
    }
  }

  private createEmptyItem(): DeliveryItem {
    return {
      name: '',
      category: 'Dokument',
      weight: 0.5,
    };
  }
}
