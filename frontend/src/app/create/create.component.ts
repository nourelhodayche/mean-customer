import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterModule } from '@angular/router';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { CustomerService } from '../services/customer.service';


@Component({
  selector: 'app-create',
  standalone:true,
  imports: [
     MatButtonModule,
     RouterModule,
     ReactiveFormsModule,
     MatFormFieldModule,
     MatInputModule,
     MatIconModule
  ],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class CreateComponent implements OnInit{

    private customerService = inject(CustomerService);

    router=inject(Router);

  form!: FormGroup;

  ngOnInit():void{
    this.form = new FormGroup({
      name: new FormControl('',Validators.required),
      email: new FormControl('',Validators.email),
      phone: new FormControl('',Validators.required)
    });
  }

  onSubmit():void{
    //if the form is valid we will send the data to the backend
    if(this.form.valid){
      this.customerService.post(this.form.value).subscribe(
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
