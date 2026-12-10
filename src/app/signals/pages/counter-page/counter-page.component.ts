import { Component, computed, signal } from '@angular/core';

@Component({
  standalone: false,
  styles: `
  :host{
    display: block;
  }
  .btn-counter{
    background-color: #9629fc;
    color: white;
    border-radius: 15px;
  }
  .btn-counter:hover{
    background-color: #a74aff;
  }
  `,
  templateUrl: './counter-page.component.html',
})
export class CounterPageComponent {
/**
  *? asReadonly()
  *? Protege la señal para que no se modifique desde afuera.
  * 
  *! Computed()
  *! Crea un signal cuyo valor es calculado a partir de otro.
  *
  *$ Ambas directivas crean señales de solo lectura. 
*/

  private _counter = signal<number>(10);
  public counter = this._counter.asReadonly();
  public squaredCounter = computed( () => this.counter() ** 2 );
  public cubedCounter = computed( () => this.counter() ** 3 );

  updateCounter(value:number){
    this._counter.update( current => current + value );
  }

  resetCounter(){
    this._counter.set(0)
  }
}
