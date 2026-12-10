import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { UsersService } from '../../services/users-service.service';
import { User } from '../../interfaces/reqres-user-interface';

@Component({
  standalone: false,
  styles: ``,
  templateUrl: './user-info-page.component.html',
})
export class UserInfoPageComponent implements OnInit {

  private usersService = inject(UsersService);

  //# Señales privadas para manejar estados
  private _currentUser = signal<User | undefined>(undefined);
  private _userId = signal<number>(1);
  private _isLoading = signal(false);

  //# Señales públicas para mostrar estados
  public currentUser = this._currentUser.asReadonly();
  public userId = this._userId.asReadonly();
  public isLoading = this._isLoading.asReadonly();

  //# Señales computadas
  public userWasFound = computed(() => !!this._currentUser());
  

  public fullName = computed<string>(() => {
    const user = this._currentUser();
    return user
      ? `${user.first_name} ${user.last_name}`
      : 'No encontrado'
  });

  loadUser(id:number){
    if(id <= 0) return;
    this._userId.set(id);
    this._currentUser.set(undefined);
    this._isLoading.set(true);

    this.usersService.getUserById(id)
      .subscribe({
        next: (user) => {
          this._currentUser.set(user);
          this._isLoading.set(false);
        },
        error: () => {
          this._currentUser.set(undefined);
          this._isLoading.set(false);
        }
      });
  }

  ngOnInit(): void {
    this.loadUser(this.userId());
  }
}
