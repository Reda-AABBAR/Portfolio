import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-project-video',
  standalone: true,
  imports: [],
  templateUrl: './project-video.component.html',
  styleUrl: './project-video.component.css'
})
export class ProjectVideoComponent implements OnInit{
  safeVideoUrl!: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer, @Inject(MAT_DIALOG_DATA) public data: { videoUrl: string }) {}

  ngOnInit(): void {
    this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.data.videoUrl);
  }
}
