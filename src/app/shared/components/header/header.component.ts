import { Component, HostListener } from '@angular/core';
import { MaterialModule } from '../../modules/material/material.module';

@Component({
  selector: 'app-header',
  imports: [MaterialModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  isScrolled: boolean = false;

  // Listen to the window scroll event
  @HostListener('window:scroll', ['$event'])
  onWindowScroll() {
    // Check if the page has scrolled past a certain threshold (e.g., 50px)
    this.isScrolled = window.scrollY > 50;
  }
}
