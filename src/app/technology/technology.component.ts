import { Component, Input, SimpleChanges } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-technology',
  standalone: true,
  imports: [],
  templateUrl: './technology.component.html',
  styleUrl: './technology.component.css'
})
export class TechnologyComponent {
  @Input() icon : string | undefined;
  iconHtml : SafeHtml | undefined;
  ishover = false;
  constructor(private sanitizer: DomSanitizer){}
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['icon']) {
      this.iconHtml = this.icon ? this.sanitizer.bypassSecurityTrustHtml(this.icon) : undefined;
    }
  }
}
