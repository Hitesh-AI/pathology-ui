import { Component } from '@angular/core';
import { OrderService } from 'src/app/services/order.service';
import { TestService } from 'src/app/services/test.service';

@Component({
  selector: 'app-test-order',
  templateUrl: './test-order.component.html',
  styleUrls: ['./test-order.component.scss']
})
export class TestOrderComponent {
  tests: any[] = [];
  orders: any[] = [];

  orderForm = {
    patientName: '',
    phone: '',
    testId: null
  };

  constructor(
    private testService: TestService,
    private orderService: OrderService
  ) {
    this.testService.getAll().subscribe(res => this.tests = res);
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getToday()
      .subscribe(res => this.orders = res);
  }

  save() {
    this.orderService.create(this.orderForm).subscribe(() => {
      this.orderForm = {} as any;
      this.loadOrders();
    });
  }
}
