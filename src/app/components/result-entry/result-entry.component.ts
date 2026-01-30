import { Component, OnInit } from '@angular/core';
import { OrderService } from 'src/app/services/order.service';
import { ResultService } from 'src/app/services/result.service';

@Component({
  selector: 'app-result-entry',
  templateUrl: './result-entry.component.html',
  styleUrls: ['./result-entry.component.scss']
})
export class ResultEntryComponent implements OnInit {

  orders: any[] = []; // list of pending orders
  resultForm = {
    orderId: null,
    resultValue: '',
    technicianNotes: ''
  };

  constructor(private orderService: OrderService,
    private resultService: ResultService) { }

  ngOnInit() {
    this.loadPendingOrders();
  }

  loadPendingOrders() {
    this.orderService.getToday()
      .subscribe(res => {
        // Filter only pending orders
        this.orders = res.filter(o => o.status === 'PENDING');
      });
  }

  submit() {
    if (!this.resultForm.orderId) {
      alert('Please select an order');
      return;
    }
    this.resultService.submit(this.resultForm)
      .subscribe(() => {
        alert('Result saved');
        this.resultForm = {} as any;
        this.loadPendingOrders(); // reload remaining pending
      });
  }
}
