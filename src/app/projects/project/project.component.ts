import { Component, Input } from '@angular/core';
import { Project } from '../../models/project.model';
import { CommonModule } from '@angular/common';
import { TechnologyComponent } from '../../technology/technology.component';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ProjectVideoComponent } from '../../project-video/project-video.component';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [CommonModule,TechnologyComponent,MatDialogModule,MatIcon],
  templateUrl: './project.component.html',
  styleUrl: './project.component.css'
})
export class ProjectComponent {
  @Input() project!: Project;
  constructor(private dialog: MatDialog) {}
  goToProject(project: number) {
    const isMobile = window.innerWidth <= 600;

    const dialogRef = this.dialog.open(ProjectVideoComponent, {
      height: isMobile ? '25vh' : '80vh',
      width: isMobile ? '95%' : '80vw',
      panelClass: isMobile ? 'full-screen-dialog' : '',
      data: { videoUrl: this.project.videoUrl }
    });
  }
}
