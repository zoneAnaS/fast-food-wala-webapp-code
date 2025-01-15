import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HeroComponent } from './components/hero/hero.component';
import { HomePageComponent } from './page/home-page/home-page.component';

@NgModule({
  declarations: [],
  imports: [CommonModule, HomeRoutingModule, HeroComponent, HomePageComponent],
})
export class HomeModule {}
