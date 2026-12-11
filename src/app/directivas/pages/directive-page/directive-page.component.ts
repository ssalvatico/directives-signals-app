import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  standalone: false,
  styles: `
  :host{
    display: block;
  }
  `,
  templateUrl: './directive-page.component.html',
})
export class DirectivePageComponent {

  // Inyección de dependencias "moderna"
  private formBuilder = inject(FormBuilder);
  private emailPattern:string = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';

  public color:string = 'green';

  public myForm = this.formBuilder.group({
    email: ['', [Validators.required, Validators.minLength(6), Validators.pattern(this.emailPattern)], ],
  });

  changeColor(){
    this.color = '#xxxxxx'.replace(/x/g, y => (Math.random()*16|0).toString(16));
  }

  // Inyección de dependencias tradicional
  // constructor(private formBuilder:FormBuilder){}
  
}
