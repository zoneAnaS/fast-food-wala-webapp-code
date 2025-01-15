import { Component } from '@angular/core';
import { MaterialModule } from '../../../../shared/modules/material/material.module';

@Component({
  selector: 'app-top-picks',
  imports: [MaterialModule],
  templateUrl: './top-picks.component.html',
  styleUrl: './top-picks.component.scss',
})
export class TopPicksComponent {}
