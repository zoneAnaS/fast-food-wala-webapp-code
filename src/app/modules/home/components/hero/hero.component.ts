import { Component } from '@angular/core';
import { MaterialModule } from '../../../../shared/modules/material/material.module';

@Component({
  selector: 'app-hero',
  imports: [MaterialModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {}
