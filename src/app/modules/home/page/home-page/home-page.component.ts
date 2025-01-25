import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { InfoComponent } from '../../components/info/info.component';
import { TopPicksComponent } from '../../components/top-picks/top-picks.component';
import { MoreInfoComponent } from '../../components/more-info/more-info.component';

@Component({
  selector: 'app-home-page',
  imports: [HeroComponent, InfoComponent, TopPicksComponent, MoreInfoComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {}
