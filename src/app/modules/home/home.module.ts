import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HeroComponent } from './components/hero/hero.component';
import { HomePageComponent } from './page/home-page/home-page.component';
import { MoreInfoComponent } from './components/more-info/more-info.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    HomeRoutingModule,
    HeroComponent,
    HomePageComponent,
    MoreInfoComponent,
  ],
})
export class HomeModule {}
