import { CommonModule } from '@angular/common';
import { Component, Input, input, SimpleChanges } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-skill',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skill.component.html',
  styleUrl: './skill.component.css'
})
export class SkillComponent {
  @Input() name : string | undefined;
  @Input() icon : string | undefined;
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
