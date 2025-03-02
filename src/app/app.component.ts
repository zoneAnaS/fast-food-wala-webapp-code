import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/components/header/header.component';
import { MaterialModule } from './shared/modules/material/material.module';
import { FooterComponent } from './shared/components/footer/footer.component';
import { OrderNowBarComponent } from './shared/components/order-now-bar/order-now-bar.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    HeaderComponent,
    OrderNowBarComponent,
    MaterialModule,
    FooterComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  joinUsTextVisible = true;
  ngOnInit(): void {}
  title = 'fast-food-wala-webapp-code';
}
