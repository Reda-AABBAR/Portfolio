import { ElementRef, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ScrollService {

  constructor() { }

  scrollTo(scroll : ElementRef): void {
    if (scroll) {      
      console.log(scroll.nativeElement);
      if (window.innerWidth <= 600) {
        console.log(scroll.nativeElement);

    const offset = window.innerWidth <= 600 ? -100 : -80;
    // Get the element's top position relative to the container
    const elementPosition = scroll.nativeElement.getBoundingClientRect().top;
    
    const container = document.querySelector('mat-drawer-content') || window;

    // Use the scrollable container's position, and apply the offset
    const offsetPosition = elementPosition + (container instanceof Window ? window.pageYOffset : container.scrollTop) + offset;

    // Scroll the container (or window) to the offset position
    container.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
        return;
      }
      scroll.nativeElement.scrollIntoView({ behavior: 'smooth'});
      const offset = window.innerWidth <= 600 ? -100 : -80;
      const elementPosition = scroll.nativeElement.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition + offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }

  }
}
