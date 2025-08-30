import { CommonModule, NgClass } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import axios from 'axios';
import { ToastrService } from 'ngx-toastr';
import { DialogModule } from "primeng/dialog";

@Component({
  selector: 'app-update-organization',
  standalone: true,
  imports: [DialogModule, FormsModule, NgClass, CommonModule],
  templateUrl: './update-organization.component.html',
  styleUrls: ['./update-organization.component.css'] 
})
export class UpdateOrganizationComponent implements OnChanges {

  display: boolean = false;
  isLoading = false;

  @Input() recordId!: number;  

  private apiUrl = 'http://localhost:8080/api/sadad';

formData: any = {
  id: null,
  organizationCode: '',
  organizationName: '',
  legalEntity: '',
  remitterBank: '',
  remitterBankAccount: '',
  remitterBankAccountName: '',
  billerId: '',
  billerName: '',
  vendorNumber: '',
  vendorName: '',
  vendorSiteCode: '',
  invoiceType: '',
  invoiceNumber: '',
  subscriptionAccountNumber: '',
  amount: 0,
  expenseAccountCode: '',
  expenseAccountName: '',
  businessCode: '',
  businessName: '',
  locationCode: '',
  locationName: '',
  status: '',
  createdByUsername: '',
  createdAt: '',
  updatedAt: '',
  costCenters: [
    {
      costCenterCode: '',
      costCenterDesc: '',
      percentage: 0
    }
  ]
};


  constructor(private toastr: ToastrService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['recordId'] && this.recordId) {
      this.fetchRecord();
    }
  }

  async fetchRecord() {
    const token = localStorage.getItem('token');
    try {
      const res = await axios.get(`${this.apiUrl}/${this.recordId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      this.formData = res.data;
      this.display = true;
    } catch (err) {
      console.error('Error fetching record ❌', err);
      this.toastr.error('Error loading data ❌');
    }
  }

  async onSubmit(form: NgForm) {
    if (form.invalid) return;

    this.isLoading = true;

    const token = localStorage.getItem('token'); 

    const body = {
      ...this.formData,  
      costCenters: [
        {
          costCenterCode: "CC-001",
          costCenterDesc: "Main Cost Center",
          percentage: 100.0
        }
      ]
    };

    try {
      await axios.put(`${this.apiUrl}/${this.recordId}`, body, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      this.toastr.success('Updated Successfully ✅', 'Success');
      this.isLoading = false;
      this.display = false;
      form.resetForm();

    } catch (err) {
      console.error('Error ❌', err);
      this.toastr.error('Error ❌', 'Please Try again');
      this.isLoading = false;
    }
  }
}
