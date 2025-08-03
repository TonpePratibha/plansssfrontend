import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent  implements OnInit{
 planForm!: FormGroup;
  isEditMode = false;
  currentPlanId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.planForm = this.fb.group({
  //     PlantemplateCode: [''],
  //    PlanNameEnglish: ['', Validators.required],
  // PlanNameArabic: ['', Validators.required],
  //     className: [''],
  //     isAutoHdfload: [''],
  //      multipleSpouseAllowed: [false],
  //    preExistingDiseaseAllowed: [''],
  //     minAgeLimit: [''],
  //     maxAgeLimit:['']
      plantemplateCode:[],
  planNameEnglish: ['', Validators.required],
  planNameArabic: ['', Validators.required],
  className: [''],
  isAutoHdfload: [false],  // boolean, not 'yes'/'no'
  multipleSpouseAllowed: [false],
  preExistingDiseaseAllowed: [false], // boolean
  minAgeLimit: [],
  maxAgeLimit: []
});

  

    // Get plan ID from route if editing
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.currentPlanId = +id;
        this.loadPlanById(this.currentPlanId);
      }
    });
  }

  loadPlanById(id: number): void {
    this.http.get<any>(`https://localhost:7192/api/plans/${id}`).subscribe(
      (plan) => {
        this.planForm.patchValue({
          plantemplateCode: plan.planTemplateCode,
         planNameEnglish: plan.planNameEnglish,
  planNameArabic:plan.planNameArabic,
          className: plan.className,

         isAutoHdfload:plan.isAutoHdfload,
  multipleSpouseAllowed: plan.multipleSpouseAllowed,
  preExistingDiseaseAllowed: plan.preExistingDiseaseAllowed,
  minAgeLimit: plan.maxAgeLimit,
  maxAgeLimit:plan.minAgeLimit
        });
      },
      (error) => {
        alert('Failed to load plan');
      }
    );
  }

  onSubmit(): void {
    const reqData = this.planForm.value;
    const headers = {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    };

    if (this.isEditMode && this.currentPlanId !== null) {
      // Update
      this.http.put(`https://localhost:7192/api/plans/${this.currentPlanId}`, reqData, headers)
        .subscribe(() => {
          alert('Plan updated successfully');
          this.router.navigate(['/plans']);
        }, err => {
          alert('Update failed');
        });
    } else {
      // Add new
      this.http.post(`https://localhost:7192/api/plans`, reqData, headers)
        .subscribe(() => {
          alert('Plan added successfully');
          this.router.navigate(['/plans']);
        }, err => {
          console.log(err);
          alert('Add failed');
        });
    }
  }

  save(): void {
    this.onSubmit(); // You can separate if needed, currently same as submit
  }

  clear(): void {
    this.planForm.reset();
    this.isEditMode = false;
    this.currentPlanId = null;
  }
}
