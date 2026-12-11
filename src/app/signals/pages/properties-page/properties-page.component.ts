import { Component, computed, effect, signal } from '@angular/core';
import { User } from '../../interfaces/reqres-user-interface';

@Component({
  standalone: false,
  styles: ``,
  templateUrl: './properties-page.component.html',
})
export class PropertiesPageComponent{

  private _user = signal<User>({
    id: 0,
    email: 'johndoe@example.com',
    first_name: 'John',
    last_name: 'Doe',
    avatar: ''
  });
  public user = this._user.asReadonly();

  public email = computed(()=> this._user().email);
  public first_name = computed(()=> this._user().first_name);
  public last_name = computed(()=> this._user().last_name);

// Los efectos disparan efectos secundarios/código cuando notan
// un cambio en la señal que tienen como dependencia.
//#Cuentan con limpieza automática, no hace falta destruirlos en
//# la función onDestroy().
  public emailChangeEffect = effect(() => {
    console.log(this.email());
  });

  public first_nameChangeEffect = effect(() => {
    console.log(this.first_name());
  });

  public last_nameChangeEffect = effect(() => {
    console.log(this.last_name());
  });


  onFieldUpdated(field:keyof User, value:string){
  this._user.set({
      ...this._user(),
      [field]: field === 'id' ? Number(value) : value,
    });
  }

  //$ Esta solucion es buena porque no crea una copia del objeto,
  //$ pero tiene desventajas. Por ejemplo Angular no detecta el cambio,
  //$ entonces no puedo aplicar efectos a esta señal ya que nunca dispara
  //$ una actualización.
  //   this._user.update(current => {
  //     switch(field){
  //       case 'email':
  //         current.email = value;
  //         break;
  //       case 'first_name':
  //         current.first_name = value;
  //         break;
  //       case 'last_name':
  //         current.last_name = value;
  //         break;
  //       case 'avatar':
  //         current.avatar = value;
  //         break;
  //       case 'id':
  //         current.id = Number(value);
  //         break;

  //       default:
  //         break;
  //     }
  //     return current;
  //   })
}
