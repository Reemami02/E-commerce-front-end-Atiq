import { Service } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface IToast {
  id: number;
  type: 'success' | 'error';
  message: string;
}

@Service()
export class ToastService {
  // the toast host listens to this stream
  toasts$ = new BehaviorSubject<IToast[]>([]);
  private nextId = 1;

  success(message: string) {
    this.add('success', message);
  }

  error(message: string) {
    this.add('error', message);
  }

  dismiss(id: number) {
    this.toasts$.next(this.toasts$.value.filter((t) => t.id !== id));
  }

  private add(type: IToast['type'], message: string) {
    const id = this.nextId++;
    this.toasts$.next([...this.toasts$.value, { id, type, message }]);
    setTimeout(() => this.dismiss(id), 3500);
  }
}
