import { Component } from '@angular/core';
import { MaterialModule } from '../../../../shared/modules/material/material.module';
import { Router } from '@angular/router';

@Component({
  selector: 'app-top-picks',
  imports: [MaterialModule],
  templateUrl: './top-picks.component.html',
  styleUrl: './top-picks.component.scss',
})
export class TopPicksComponent {
  constructor(private router: Router) {}
  sendData(dishName: string) {
    // Pass data through the router's state object
    this.router.navigate(['/menu'], { state: { message: dishName } });
  }
}
