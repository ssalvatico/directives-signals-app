import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  standalone: false,
  styleUrl: './product-page.component.css',
  templateUrl: './product-page.component.html',
})
export class ProductPageComponent {

  // Inyección de dependencias "moderna"
  private formBuilder = inject(FormBuilder);

  public color:string = 'green';

  public myForm = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(6), Validators.email], ],
  });

  changeColor(){
    this.color = '#xxxxxx'.replace(/x/g, y => (Math.random()*16|0).toString(16));
  }

  // Inyección de dependencias tradicional
  // constructor(private formBuilder:FormBuilder){}
  
}
