import { Component, inject } from '@angular/core';
import { FormRoot } from '@angular/forms/signals';
import { FromStepComponent } from './steps/from-step.component';
import { ItemsStepComponent } from './steps/items-step.component';
import { ServiceStepComponent } from './steps/service-step.component';
import { SummaryStepComponent } from './steps/summary-step.component';
import { ToStepComponent } from './steps/to-step.component';
import { FormService } from './form.service';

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
  private service = inject(FormService);
  public steps = this.service.steps;
  public activeStep = this.service.activeStep;
  public fieldForStep = this.service.fieldForStep;
  public activeStepIndex = this.service.activeStepIndex;
  public furthestStepIndex = this.service.furthestStepIndex;
  public stepLabelById = this.service.stepLabelById;
  public deliveryForm = this.service.deliveryForm;
  public deliveryModel = this.service.deliveryModel;
  public isStepValid = this.service.isStepValid;
  public totalWeight = this.service.totalWeight;
  public isFirstStep = this.service.isFirstStep;
  public isSummaryStep = this.service.isSummaryStep;
  public goToStep = this.service.goToStep;
  public canOpenStep = this.service.canOpenStep;
  public jumpToStep = this.service.jumpToStep;
  public openStepFromNavigation = this.service.openStepFromNavigation;
}
