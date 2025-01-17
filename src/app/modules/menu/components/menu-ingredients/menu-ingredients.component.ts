import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MaterialModule } from '../../../../shared/modules/material/material.module';

@Component({
  selector: 'app-menu-ingredients',
  imports: [MaterialModule],
  templateUrl: './menu-ingredients.component.html',
  styleUrl: './menu-ingredients.component.scss',
})
export class MenuIngredientsComponent {
  constructor(
    public dialogRef: MatDialogRef<MenuIngredientsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: string[]
  ) {}

  close() {
    this.dialogRef.close();
  }
}
