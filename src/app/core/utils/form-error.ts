import { AbstractControl } from '@angular/forms';

// returns the message to show under a field (empty string = no error)
export function controlError(control: AbstractControl | null, patternMessage = 'Invalid format'): string {
  if (!control || !control.invalid || !(control.touched || control.dirty)) return '';

  const errors = control.errors ?? {};

  if (errors['required']) return 'This field is required';
  if (errors['email']) return 'Enter a valid email';
  if (errors['minlength']) return `At least ${errors['minlength'].requiredLength} characters`;
  if (errors['maxlength']) return `At most ${errors['maxlength'].requiredLength} characters`;
  if (errors['min']) return `Minimum value is ${errors['min'].min}`;
  if (errors['max']) return `Maximum value is ${errors['max'].max}`;
  if (errors['pattern']) return patternMessage;

  return 'Invalid value';
}
