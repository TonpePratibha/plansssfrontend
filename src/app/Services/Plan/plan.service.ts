import { Injectable } from '@angular/core';
import { HttpService } from '../Http/http.service';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PlanService {

  constructor(private http: HttpService) {}

  Register(reqData: any) {
    let headers = {
      headers: new HttpHeaders({ 
        'Content-Type': 'application/json' 
      })
    };
    return this.http.PostService("https://localhost:7192/api/plans", reqData, headers);
  }


  getplans(){
    let headers={
      headers:new HttpHeaders({
        'Content-Type': 'application/json',
       
  
      })
  
    };
    return this.http.getService("https://localhost:7192/api/plans",headers);
  }

  deleteplan(id: number) {
    let headers = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    };
    return this.http.deleteService(`https://localhost:7192/api/plans/${id}`, headers);
  }
  
  updateplan(id: number, reqData: any) {
    let headers = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    };
    return this.http.putService(`https://localhost:7192/api/plans/${id}`, reqData, headers);
  }
  // getEmployeeById(id: number) {
  //   let headers = {
  //     headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  //   };
  //   return this.http.getServiceById(`https://localhost:7138/api/employee/${id}`, headers);
  // }
  
  getplanById(id: number) {
    const headers = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      })
    };
  
    const url = `https://localhost:7192/api/plans/${id}`;
    return this.http.getServiceById(url, headers);
  }
}
