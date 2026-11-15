import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [],
  templateUrl: './education.component.html',
  styleUrl: './education.component.css'
})
export class EducationComponent {
 
  
  @Input() title : string | undefined;
  @Input() date : string | undefined;
  @Input() name : string | undefined;
}
