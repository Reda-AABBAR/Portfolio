import { CommonModule } from '@angular/common';
import { Component, Input, SimpleChanges } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-service',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './service.component.html',
  styleUrl: './service.component.css'
})
export class ServiceComponent {
  @Input() name : string | undefined;
  @Input() icon : string | undefined;
  @Input() description : string | undefined;
  iconHtml : SafeHtml | undefined;
  ishover = false;
  constructor(private sanitizer: DomSanitizer){}
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['icon']) {
      this.iconHtml = this.icon ? this.sanitizer.bypassSecurityTrustHtml(this.icon) : undefined;
    }
  }
  hover(ishover : boolean){
    this.ishover = ishover;
  }
}
