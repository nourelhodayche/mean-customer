import { Component, inject, OnInit } from '@angular/core';
import { CustomerService } from '../services/customer.service';
import { Customer } from '../models/customer.model';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-list',
  imports: [ MatButtonModule,
     CommonModule,
     RouterModule,
     MatIconModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent implements OnInit {

  private customerService = inject(CustomerService);
  router = inject(Router)
  //customer list
  customers!: Customer[];

ngOnInit():void{
  this.customerService.get().subscribe(
    data => {
      console.log("customers: ",data);
      this.customers = data;
    },
    error => {
      console.error("error: ", error);
    }
  )
}

initData():void{
  this.customerService.get().subscribe(
     data=>{
          console.log("customers:",data)
          this.customers = data;
        },
        error=>{
          console.error("error:", error)
        }
  )
}

onDelete(customer: Customer):void{
  if(window.confirm("Are you sure you want to delete the customer: "+customer.name+" ?")){
    this.customerService.delete(customer._id!, customer).subscribe(
      data=>{
        this.initData();
        },
        error=>{
          console.error("error:", error)
        }
    )
  }
}

}
