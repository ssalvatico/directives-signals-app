import { Component, inject, NgZone, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.component.css',
  templateUrl: './app.component.html',
})
export class App implements OnInit, OnDestroy {
  protected readonly title = signal('directiveSignalsApp');

  private zone = inject(NgZone);

  // Se escucha fuera de Angular para no disparar detección de cambios en cada movimiento
  private onMouseMove = (event: MouseEvent): void => {
    const style = document.documentElement.style;
    style.setProperty('--mx', `${event.clientX}px`);
    style.setProperty('--my', `${event.clientY}px`);
  };

  ngOnInit(): void {
    this.zone.runOutsideAngular(() =>
      document.addEventListener('mousemove', this.onMouseMove, { passive: true }),
    );
  }

  ngOnDestroy(): void {
    document.removeEventListener('mousemove', this.onMouseMove);
  }
}
