import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ExperienceComponent } from './experience/experience.component';

@Component({
  selector: 'app-experiences',
  standalone: true,
  imports: [CommonModule,ExperienceComponent],
  templateUrl: './experiences.component.html',
  styleUrl: './experiences.component.css'
})
export class ExperiencesComponent {
      experiences = [
        {
          title: "L2 Support Engineer at HPS – Payment Services",
          description: "As an L2 Support Engineer at HPS, I handle technical incidents, integrate enhancements, and resolve critical defects across the PowerCARD application. I ensure application stability, compliance with international payment scheme specifications (Visa, Mastercard, American Express, UPI, etc.), and reliable production operations across multiple clients.",
          date: "January 2026 – Present",
          image: "assets/hps.png",
          entrepriseName: "HPS – Hightech Payment Systems"
        },
        {
          title: "JAVA Developer at M2M Group",
          description: "During my internship at M2M Group, I developed AI-powered solutions for MX-Payment, integrating advanced technologies like Spring AI and OpenAI to automate code generation and enhance transaction management systems.",
          date: "February 2025 – October 2025",
          image: "assets/Logo-M2M-Group.gif",
          entrepriseName:'M2M Group'
        },{
          title: "Software engineer intern at Sogec",
          description: "During my second internship at SOGEC, I developed a web application named Sogec Management System (SMP) for the company Sogec. This project involved creating web applications using Java, Spring, Spring Boot, Spring Security, MySQL and Angular, and deploying them on a local cluster using Nginx, Docker and Kubernetes. My work focused on creating a complete and scalable web application to help the company manage its tenders.",
          date: "June 2024 - Sept 2024",
          image: "assets/sogec.png",
          entrepriseName:'Sogec'
        },
        {
          title: "Software engineer intern at Sogec",
          description: "During my internship as a Software Engineer at SOGEC, I was responsible for the design and development of a human resource management application. Using Java, JavaFX, and MySQL, I played a key role in creating a system that efficiently handles HR processes, leveraging my technical skills to ensure a robust and user-friendly application.",
          date: "June 2023 - Sept 2023",
          image: "assets/sogec.png",
          entrepriseName:'Sogec'
        }
      ]

}
