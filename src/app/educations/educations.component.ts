import { Component } from '@angular/core';
import { EducationComponent } from './education/education.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-educations',
  standalone: true,
  imports: [EducationComponent,CommonModule],
  templateUrl: './educations.component.html',
  styleUrl: './educations.component.css'
})
export class EducationsComponent {
  educations = [
    {
      title: "Engineer's degree in software engineering",
      name: "Faculty of Sciences and Techniques Hassan 1st in Settat",
      date: "Sept 2023 - Sept 2025",
    },
    {
      title: "University degree in science and technology",
      name: "Faculty of Sciences and Techniques Sidi Mohammed ben Abd ellah in Fes",
      date: "Sept 2020 - June 2022",
    },
    {
      title: "High School Degree in Math A",
      name: "School of Mohammed Derfoufi in Agadir",
      date: "Sept 2019 - June 2020",
    }
  ]
}
