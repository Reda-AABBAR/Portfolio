import { ChangeDetectorRef, Component, ElementRef, HostBinding, HostListener, ViewChild, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { WelcomePageComponent } from './welcome-page/welcome-page.component';
import { SkillComponent } from './skills/skill/skill.component';
import { SkillsComponent } from './skills/skills.component';
import { ExperiencesComponent } from './experiences/experiences.component';
import { ExperienceComponent } from './experiences/experience/experience.component';
import { AboutMeComponent } from './about-me/about-me.component';
import { EducationComponent } from './educations/education/education.component';
import { EducationsComponent } from './educations/educations.component';
import { ServiceComponent } from './services/service/service.component';
import { ServicesComponent } from './services/services.component';
import { ProjectComponent } from './projects/project/project.component';
import { ProjectsComponent } from './projects/projects.component';
import { ContactMeComponent } from './contact-me/contact-me.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FooterComponent } from './footer/footer.component';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';
import { ScrollService } from './core/services/scroll/scroll.service';
import {MatDrawer, MatSidenavModule} from '@angular/material/sidenav';
import {MatListModule} from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    WelcomePageComponent,
    SkillsComponent,
    SkillComponent,
    ExperiencesComponent,
    ExperienceComponent,
    AboutMeComponent,
    EducationComponent,
    EducationsComponent,
    ServiceComponent,
    ServicesComponent,
    ProjectComponent,
    ProjectsComponent,
    ContactMeComponent,
    CommonModule,
    NgxExtendedPdfViewerModule,MatSidenavModule,
    MatListModule,
    MatButtonModule,
    FooterComponent               // Use CommonModule for common directives
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  encapsulation: ViewEncapsulation.None,
})
export class AppComponent {
  title = 'Reda Aabbar';
  @ViewChild('contact', { static: false }) contactElement!: ElementRef;
  @ViewChild('home', { static: false }) homeElement!: ElementRef;
  @ViewChild('skill', { static: false }) skillElement!: ElementRef;
  @ViewChild('experience', { static: false }) experienceElement!: ElementRef;
  @ViewChild('about', { static: false }) aboutElement!: ElementRef;
  @ViewChild('education', { static: false }) educationElement!: ElementRef;
  @ViewChild('service', { static: false }) serviceElement!: ElementRef;
  @ViewChild('project', { static: false }) projectElement!: ElementRef;
  @ViewChild('drawer', { static: false }) drawer!: MatDrawer;
  screenWidth = 0;
  isDrawerOpend = false;
  constructor(private cdr: ChangeDetectorRef,private scroll: ScrollService) {}
  ngOnInit() {
    // Update your properties here if needed
    // Manually detect changes after updating properties
    this.cdr.detectChanges();
    this.screenWidth = window.innerWidth;
    
  }
  hireMe(){
    window.open('mailTo:redaaabbar9@gmail.com');
  }
  scrollTo(componant: string) {
    if (this.screenWidth <= 1100 && this.drawer) {
      // Close the drawer first
      if (!this.isDrawerOpend) {
        this.performScroll(componant);
        
      }else{
        this.drawer.close().then(() => {
          this.performScroll(componant); // Perform scroll after the drawer is closed
        });
      }
      
    } else {
      this.performScroll(componant);
    }
  }
  
  performScroll(component: string) {
    if (component === 'home') {
      this.scroll.scrollTo(this.homeElement);
    } else if (component === 'about') {
      this.scroll.scrollTo(this.aboutElement);
    } else if (component === 'project') {
      this.scroll.scrollTo(this.projectElement);
    } else if (component === 'contact') {
      this.scroll.scrollTo(this.contactElement);
    } else if (component === 'skill') {
      this.scroll.scrollTo(this.skillElement);
    }
  }

  onDrawerToggle(isOpened: boolean): void {
    if (isOpened) {
      this.isDrawerOpend = true;
    } else {
      this.isDrawerOpend = false;
    }
  }

  @HostListener('window:resize', ['$event'])
    onResize(event: Event): void {
    this.screenWidth = (event.target as Window).innerWidth;
    // console.log(`Screen width changed to: ${this.currentScreenWidth}px`);
  }
}
