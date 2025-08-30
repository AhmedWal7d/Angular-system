import { NgClass, CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { DialogModule } from "primeng/dialog";
import { ToastrService } from 'ngx-toastr';
import axios from 'axios';

@Component({
  selector: 'app-add-organization',
  standalone: true,
  imports: [DialogModule, FormsModule, NgClass, CommonModule , NgFor],
  templateUrl: './add-organization.component.html',
  styleUrls: ['./add-organization.component.css'],
})
export class AddOrganizationComponent {
  display: boolean = false;
  isLoading = false;

  private apiUrl = 'http://localhost:8080/api/sadad';

  organizations: any[] = [];



  constructor(private toastr: ToastrService) {}

  async ngOnInit() {
    
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(this.apiUrl, {
        headers: { 'Authorization': `Bearer ${token}` }

        
      });
      this.organizations = res?.data;
     
      
   
      
    } catch (err) {
      console.error('Error fetching organizations ❌', err);
    }
  }


async onOrganizationChange(event: Event) {
  const selectElement = event.target as HTMLSelectElement;
  const id = selectElement.value;  

  if (!id) return;

  // لو اختار "فاتورة جديدة" يفضي الفورم
  if (id === 'new') {
    const form: any = document.querySelector('form');
    if (form) {
      form.reset(); // يمسح القيم كلها
    }
    return; // اخرج من الدالة
  }

  try {
    const token = localStorage.getItem('token');
    const res = await axios.get(`${this.apiUrl}/${id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    const orgData = res.data;

    const form: any = document.querySelector('form');
    if (form) {
      Object.keys(orgData).forEach(key => {
        const input: any = form.querySelector(`[name="${key}"]`);
        if (input) input.value = orgData[key];
      });
    }

  } catch (err) {
    console.error('Error loading organization ❌', err);
    this.toastr.error('Failed to load organization data ❌');
  }
}



  async onSubmit(form: NgForm) {
    if (form.invalid) return;

    this.isLoading = true;
    const token = localStorage.getItem('token');

    const body = {
      ...form.form.value,
      costCenters: [
        { costCenterCode: "CC-001", costCenterDesc: "Main Cost Center", percentage: 100.0 }
      ]
    };

    try {
      await axios.post(this.apiUrl, body, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      this.toastr.success('Created Successfully ✅', 'Success');
      this.isLoading = false;
      this.display = false;
      form.resetForm();

    } catch (err) {
      console.error('Error ❌', err);
      this.toastr.error('Error ❌', 'Please Try again');
      this.isLoading = false;
    }
  }
  showDialog() {
    this.display = true;

  }
}
