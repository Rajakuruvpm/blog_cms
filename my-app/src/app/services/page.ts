import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Page {
 constructor(private http: HttpClient){}
  getAll(){
    return this.http.get('http://localhost:3000/api/users');
  }
  create(user:any){
    return this.http.post('http://localhost:3000/api/users',user);
  }
  update(data: any) {
  return this.http.put(`http://localhost:3000/users/${data._id}`, data);
}
delete(id: any) {
  return this.http.delete(`http://localhost:3000/api/users/${id}`);
}}
