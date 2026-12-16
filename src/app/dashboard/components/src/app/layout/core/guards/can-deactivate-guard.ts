import { CanDeactivateFn } from '@angular/router';
import { ICanDeactivate} from '../model/canDeactivate.model';

export const canDeactivateGuard: CanDeactivateFn<ICanDeactivate> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  return component.canDeactivate ? component.canDeactivate() : true;
};
