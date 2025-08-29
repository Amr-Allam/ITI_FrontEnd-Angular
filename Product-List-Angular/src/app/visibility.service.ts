import { Injectable, EventEmitter } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class VisibilityService {
  visibilityChanged: EventEmitter<boolean> = new EventEmitter();

  setVisibility(isVisible: boolean): void {
    this.visibilityChanged.emit(isVisible);
  }
}
