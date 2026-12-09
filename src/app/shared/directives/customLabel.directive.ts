import { Directive, ElementRef, Input, OnInit } from '@angular/core';
import { ValidationErrors } from '@angular/forms';

@Directive({
  selector: '[customLabel]',
  standalone: false,
})
export class CustomLabelDirective implements OnInit{

  private hostElement?:ElementRef<HTMLElement>
  private _color:string = '';
  private _errors:ValidationErrors|null|undefined;

  @Input('color') set color(value: string) {
    this._color = value;
    this.setStyle();    
  }

  @Input('errors') set errors(value:ValidationErrors|null|undefined){
    if(!value) return;

    this._errors = value;
    console.log(Object.keys(this._errors));
    this.setErrorMessage();

  }

  constructor(private element:ElementRef<HTMLElement>){
    this.hostElement = element;
  }

  ngOnInit(): void {
    this.setStyle();
  }
  
  setStyle(){
    if(!this.hostElement) return;
    this.hostElement!.nativeElement.style.color = this._color;
  }

  setErrorMessage(){
    if(!this._errors || !this.hostElement) return;
    switch (Object.keys(this._errors)[0]) {
      case 'required':
        this.hostElement.nativeElement.innerText = 'required';
        break;
      case 'minlength':
        this.hostElement.nativeElement.innerText = 'minlength';
        break;
      case 'email':
        this.hostElement.nativeElement.innerText = 'email';
        break;
    }
  }
}
