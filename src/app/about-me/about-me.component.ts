import { Component, ElementRef, EventEmitter, Output, Renderer2, ViewChild } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CvToggelPageComponent } from '../cv-toggel-page/cv-toggel-page.component';

@Component({
  selector: 'app-about-me',
  standalone: true,
  imports: [MatDialogModule],
  templateUrl: './about-me.component.html',
  styleUrl: './about-me.component.css',
  
})
export class AboutMeComponent {
  @Output() contact_me= new EventEmitter<string>();
  // @ViewChild('element1') element1!: ElementRef;
  // @ViewChild('element2') element2!: ElementRef;
  constructor(private renderer: Renderer2,public dialog: MatDialog) {}

  // ngAfterViewInit() {
  //   const width1 = this.element1.nativeElement.offsetHeight;
  //   const width2 = this.element2.nativeElement.offsetHeight;

  //   const minWidth = Math.min(width1, width2);

  //   this.renderer.setStyle(this.element1.nativeElement, 'height', `${minWidth}px`);
  //   this.renderer.setStyle(this.element2.nativeElement, 'height', `${minWidth}px`);
  // }
  openDialog() {
    this.dialog.open(CvToggelPageComponent, {
      minWidth: (window.innerWidth < 768)? '96%':'90%',
      height: '95%',
       panelClass: 'transparent-dialog',
      //  backdropClass: 'transparent-backdrop',
      data: { message: 'Reda-AABBAR-cv.pdf' },
    });
  }

  contactMe(){
    this.contact_me.emit('contact');
  }
}
