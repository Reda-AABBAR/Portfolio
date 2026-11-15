import { CommonModule } from '@angular/common';
import { Component, Inject, inject } from '@angular/core';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-cv-toggel-page',
  standalone: true,
  imports: [NgxExtendedPdfViewerModule,CommonModule, MatDialogModule, MatButtonModule,MatIconModule],
  templateUrl: './cv-toggel-page.component.html',
  styleUrl: './cv-toggel-page.component.css'
})
export class CvToggelPageComponent {
  constructor(
    public dialogRef: MatDialogRef<CvToggelPageComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { message: string }
  ) {}

  close() {
    this.dialogRef.close();
  }
}
