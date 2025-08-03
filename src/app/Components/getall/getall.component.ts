import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-getall',
  templateUrl: './getall.component.html',
  styleUrl: './getall.component.scss'
})
export class GetallComponent {




 columns = [
  { key: 'planTemplateCode', label: 'Plan Template Code' },
  { key: 'planNameEnglish', label: 'Plan Name English' },
  { key: 'planNameArabic', label: 'Plan Name Arabic' },
  { key: 'className', label: 'Class Name' },
  { key: 'isAutoHdfload', label: 'Is Auto HDF Load' },
  { key: 'multipleSpouseAllowed', label: 'Multiple Spouse Allowed' },
  { key: 'preExistingDiseaseAllowed', label: 'Pre-existing Disease Allowed' },
  { key: 'minAgeLimit', label: 'Min Age Limit' },
  { key: 'maxAgeLimit', label: 'Max Age Limit' }
];

rows: any[] = [];

constructor(private http: HttpClient,private router:Router) {}



ngOnInit(): void {
  this.getPlans();
}


editRow(row: any): void {
  this.router.navigate(['/register', row.planTemplateCode]);
}
getPlans(): void {
  const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

  this.http.get<any[]>('https://localhost:7192/api/plans', { headers }).subscribe({
    next: (data) => {
      console.log('API response:', data);
      this.rows = data; // data should be an array of plan objects
    },
    error: (err) => {
      console.error('Error fetching plans:', err);
    }
  });
}

  
  }


