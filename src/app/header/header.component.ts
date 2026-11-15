import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, Output } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ScrollService } from '../core/services/scroll/scroll.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule,MatIconModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
    @Input()  home!:ElementRef;
    @Input()  about!:ElementRef;
    @Input()  project!:ElementRef;
    @Input()  contact!:ElementRef;
    @Output() scroll = new EventEmitter<string>();
    @Output() toggleClicked = new EventEmitter();
    page='home';
    constructor(
    ){}

    scrollTo(componant: string){
      this.page=componant;
      this.scroll.emit(componant);
    }
    hireMe(){
      window.open('mailTo:redaaabbar9@gmail.com');
    }
    toggle(){
      this.toggleClicked.emit();
    }
}
