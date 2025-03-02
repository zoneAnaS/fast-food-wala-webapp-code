import { Component, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Clipboard } from '@angular/cdk/clipboard';

@Component({
  selector: 'app-order-now-bar',
  imports: [],
  templateUrl: './order-now-bar.component.html',
  styleUrl: './order-now-bar.component.scss',
})
export class OrderNowBarComponent {
  phoneNumber = '+917304878733';

  constructor(private clipboard: Clipboard) {}
  private _snackBar = inject(MatSnackBar);

  openSnackBar(message: string) {
    this._snackBar.open(message, 'close', {
      duration: 2000,
    });
  }

  copyToClipboard(text: string, type: string): void {
    this.clipboard.copy(text);
    this.openSnackBar(`${type} copied to clipboard!`);
  }

  makeCall() {
    if (this.isMobileDevice()) {
      window.location.href = `tel:${this.phoneNumber}`;
    } else {
      this.copyToClipboard(this.phoneNumber, 'Phone Number');
    }
  }

  isMobileDevice(): boolean {
    return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  }
}
