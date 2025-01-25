import { Component, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MaterialModule } from '../../modules/material/material.module';
import { Clipboard } from '@angular/cdk/clipboard';

@Component({
  selector: 'app-footer',
  imports: [MaterialModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  constructor(private clipboard: Clipboard) {}
  private _snackBar = inject(MatSnackBar);
  currentYear: number = new Date().getFullYear();
  phoneNumber: string = '7304878733';
  email: string = 'fastfoodwala01@gmail.com';

  openSnackBar(message: string) {
    this._snackBar.open(message, 'close', {
      duration: 2000,
    });
  }

  copyToClipboard(text: string, type: string): void {
    this.clipboard.copy(text);
    this.openSnackBar(`${type} copied to clipboard!`);
  }
}
