import { computed, Service, signal } from '@angular/core';
import { form, required, applyEach, min, max } from '@angular/forms/signals';
import { Delivery, DeliveryItem, EditableFormStep, FormStep } from './form.model';

const FORM_STEPS: FormStep[] = ['from', 'to', 'items', 'service', 'summary'];

@Service()
export class FormService {
  public readonly steps = FORM_STEPS;
  public readonly stepLabelById: Record<FormStep, string> = {
    from: 'Absender',
    to: 'Empfaenger',
    items: 'Inhalt',
    service: 'Service',
    summary: 'Zusammenfassung',
  };

  public readonly activeStepIndex = signal(0);
  public readonly furthestStepIndex = signal(0);
  public readonly activeStep = computed(() => this.steps[this.activeStepIndex()]);
  public readonly isFirstStep = computed(() => this.activeStepIndex() === 0);
  public readonly isSummaryStep = computed(() => this.activeStep() === 'summary');

  public readonly deliveryModel = signal<Delivery>({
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

  public readonly deliveryForm = form(this.deliveryModel, (path) => {
    required(path.from.name);
    required(path.from.streetname);
    required(path.from.city);
    min(path.from.zip, 10000);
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

  public readonly totalWeight = computed(() =>
    this.deliveryForm
      .items()
      .value()
      .reduce((sum, item) => sum + item.weight, 0),
  );

  public fieldForStep(step: EditableFormStep) {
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

  public isStepValid(step: EditableFormStep): boolean {
    return this.fieldForStep(step)().valid();
  }

  public canOpenStep(index: number): boolean {
    const summaryIndex = this.steps.length - 1;
    if (index === summaryIndex) {
      return this.furthestStepIndex() >= summaryIndex - 1;
    }

    return index <= this.furthestStepIndex();
  }

  public goToStep(dir: number): void {
    let nextIndex = this.activeStepIndex();
    switch (dir) {
      case 1:
        if (this.activeStepIndex() === this.steps.length - 1) {
          return;
        }
        const currentStep = this.activeStep() as EditableFormStep;
        const step = this.fieldForStep(currentStep);

        if (step().invalid()) {
          return;
        }

        nextIndex = Math.min(this.steps.length - 1, this.activeStepIndex() + 1);
        this.furthestStepIndex.update((current) => Math.max(current, nextIndex));
        break;
      case -1:
        if (this.activeStepIndex() === 0) {
          return;
        }
        nextIndex = this.activeStepIndex() - 1;
        break;
    }
    this.activeStepIndex.set(nextIndex);
  }

  public jumpToStep(step: EditableFormStep): void {
    const index = this.steps.indexOf(step);

    if (index <= this.furthestStepIndex()) {
      this.activeStepIndex.set(index);
    }
  }

  public openStepFromNavigation(index: number): void {
    if (this.canOpenStep(index)) {
      this.activeStepIndex.set(index);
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
