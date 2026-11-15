import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ScrollService } from '../core/services/scroll/scroll.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [MatIconModule,MatButtonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  @Output() scroll= new EventEmitter();
  toTop(){
    if (window.innerWidth < 768) {
      this.scroll.emit();
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  

}
