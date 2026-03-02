import { CustomerService } from '../services/customer.service';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Customer } from '../models/customer.model';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule,
    MatIconModule, RouterLink],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit{

  private activatedRouter = inject(ActivatedRoute);

  private customerService= inject(CustomerService);

  customerId!:string;

  customer!:Customer;

  ngOnInit(): void {
    this.customerId = this.activatedRouter.snapshot.params["id"];

    if(this.customerId){
      this.customerService.getById(this.customerId).subscribe(
         data=>{
          this.customer=data;
        },
        error=>{
          console.error("error:", error)
        }
      )
    }

    console.log("customer id" ,this.customerId)
  }

}
