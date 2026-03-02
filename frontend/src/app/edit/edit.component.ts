import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CustomerService } from '../services/customer.service';
import { Customer } from '../models/customer.model';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [
     CommonModule,
     RouterModule,
     MatIconModule,
     MatButtonModule,
     ReactiveFormsModule,
     MatFormFieldModule,
     MatInputModule],
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.css'
})
export class EditComponent implements OnInit{
private activatedRouter = inject(ActivatedRoute);

  private customerService= inject(CustomerService);

  customerId!:string;

  customer!:Customer;

  router=inject(Router);

  form!: FormGroup;

  ngOnInit(): void {
    this.customerId = this.activatedRouter.snapshot.params["id"];

    //initialise the form
    this.form = new FormGroup({
      name: new FormControl('',Validators.required),
      email: new FormControl('',Validators.email),
      phone: new FormControl('',Validators.required)
    })

    if(this.customerId){
      this.customerService.getById(this.customerId).subscribe(
         data=>{
          this.customer=data;
          this.form.patchValue(data);
          //patchValue fills the form fields with the data from data.
        },
        error=>{
          console.error("error:", error)
        }
      )



    console.log("customer id" ,this.customerId)
  }
}


onSubmit():void{
    //if the form is valid we will send the data to the backend
    if(this.form.valid){
      this.customerService.put(this.customerId,this.form.value).subscribe(
        data=>{
          console.log("data posted")
          this.router.navigate(["/"])
        },
        error=>{
          console.error("error:", error)
        }
      )
    }
  }
}
