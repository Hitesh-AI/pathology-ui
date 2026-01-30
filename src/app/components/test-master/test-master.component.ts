import { Component } from '@angular/core';
import { TestService } from 'src/app/services/test.service';

@Component({
  selector: 'app-test-master',
  templateUrl: './test-master.component.html',
  styleUrls: ['./test-master.component.scss']
})
export class TestMasterComponent {
  tests: any[] = [];
  search = '';

  testForm = {
    testName: '',
    testCode: '',
    sampleType: '',
    normalRange: '',
    price: null
  };

  constructor(private service: TestService) {
    this.loadTests();
  }

  loadTests() {
    this.service.getAll(this.search)
      .subscribe(res => this.tests = res);
  }

  save() {
    this.service.create(this.testForm).subscribe(() => {
      this.testForm = {} as any;
      this.loadTests();
    });
  }
}
