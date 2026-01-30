import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TestMasterComponent } from './components/test-master/test-master.component';
import { TestOrderComponent } from './components/test-order/test-order.component';
import { ResultEntryComponent } from './components/result-entry/result-entry.component';

const routes: Routes = [
  { path: '', redirectTo: 'tests', pathMatch: 'full' },
  { path: 'tests', component: TestMasterComponent },
  { path: 'orders', component: TestOrderComponent },
  { path: 'results', component: ResultEntryComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
