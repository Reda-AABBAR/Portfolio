import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css'
})
export class ExperienceComponent {
  @Input() image : string | undefined;
  @Input() entrepriseName : string | undefined;
  @Input() title : string | undefined;
  @Input() date : string | undefined;
  @Input() description : string | undefined;
  @Input() nbr!: number;
}
