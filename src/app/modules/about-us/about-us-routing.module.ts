import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutUsContainerComponent } from './components/about-us-container/about-us-container.component';

const routes: Routes = [
  {
    path: '',
    component: AboutUsContainerComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AboutUsRoutingModule {}
