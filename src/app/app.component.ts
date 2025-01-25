import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/components/header/header.component';
import { MaterialModule } from './shared/modules/material/material.module';
import { FooterComponent } from './shared/components/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, MaterialModule, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  joinUsTextVisible = false;
  private timer: any;
  time: number = 2000;
  ngOnInit(): void {
    const button = document.querySelector('.join-btn') as HTMLButtonElement;
    // Periodically toggle text visibility
    setTimeout(() => {
      this.joinUsTextVisible = true;
    }, 5000); // 5 seconds
  }
  title = 'fast-food-wala-webapp-code';
}
