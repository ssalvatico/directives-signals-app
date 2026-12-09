import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[customLabel]',
  standalone: false,
})
export class CustomLabelDirective implements OnInit{

  private hostElement?:ElementRef<HTMLElement>
  private _color:string = '';

  @Input('color') set color(value: string) {
    this._color = value;
    this.setStyle();
  }

  setStyle(){
    if(!this.hostElement) return;
    this.hostElement!.nativeElement.style.color = this._color;
  }

  constructor(private element:ElementRef<HTMLElement>){
    this.hostElement = element;
  }

  ngOnInit(): void {
    this.setStyle();
  }
}
