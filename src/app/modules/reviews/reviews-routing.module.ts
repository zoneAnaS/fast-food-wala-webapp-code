import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReviewsContainerComponent } from './components/reviews-container/reviews-container.component';

const routes: Routes = [
  {
    path: '',
    component: ReviewsContainerComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReviewsRoutingModule {}
