import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { SingleUserResponse, User } from '../interfaces/reqres-user-interface';

@Injectable({providedIn: 'root'})
export class UsersService {
    private httpClient = inject(HttpClient);

    //$ Esto podría ir como variable de entorno.
    private baseUrl:string = 'https://reqres.in/api/users';

    getUserById(id: number): Observable<User>{
        return this.httpClient.get<SingleUserResponse>(`${this.baseUrl}/${id}`)
            .pipe(
                map(response => response.data),
                tap( console.log ),
            )
    }
    
}