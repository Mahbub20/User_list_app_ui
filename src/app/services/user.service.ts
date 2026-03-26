import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private usersSubject = new BehaviorSubject<any[]>([]);
  users$ = this.usersSubject.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  loading$ = this.loadingSubject.asObservable();

  private totalSubject = new BehaviorSubject<number>(0);
  total$ = this.totalSubject.asObservable();

  constructor(private http: HttpClient) { }

    getUsers(paramsObj: any) {
    this.loadingSubject.next(true);

    let params = new HttpParams();

    Object.keys(paramsObj).forEach(key => {
      if (paramsObj[key] !== null && paramsObj[key] !== undefined) {
        params = params.set(key, paramsObj[key]);
      }
    });

    this.http.get<any>('http://localhost:5188/api/users', { params })
      .subscribe(res => {
        this.usersSubject.next(res.data);
        this.totalSubject.next(res.total);
        this.loadingSubject.next(false);
      });
  }
}
