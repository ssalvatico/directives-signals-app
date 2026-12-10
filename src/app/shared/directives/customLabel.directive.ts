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
    this._errors = value;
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
    if(!this.hostElement) return;
    if(!this._errors) {
      this.hostElement.nativeElement.innerText = 'Campo válido';
      return;
    };
    switch (Object.keys(this._errors)[0]) {
      case 'required':
        this.hostElement.nativeElement.innerText = 'Este campo es obligatorio.';
        break;
      case 'minlength':
        const min = this._errors['minlength']['requiredLength'];
        const current = this._errors['minlength']['actualLength'];
        this.hostElement.nativeElement.innerText = `Debe tener al menos ${min} caracteres. (${current}/${min})`;
        break;
      case 'pattern':
        this.hostElement.nativeElement.innerText = 'Debe ser un email válido.';
        break;
    }
  }
}
