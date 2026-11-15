import { animate, state, style, transition, trigger } from '@angular/animations';
import { AfterViewInit, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgParticlesModule } from 'ng-particles';
// import { ParticlesModule } from 'angular-particle';
import { MoveDirection, ClickMode, HoverMode, OutMode, Engine, Container } from "tsparticles-engine";
import { loadSlim } from "tsparticles-slim";
@Component({
  selector: 'app-welcome-page',
  standalone: true,
  imports: [NgParticlesModule],
  templateUrl: './welcome-page.component.html',
  styleUrl: './welcome-page.component.css'
})
export class WelcomePageComponent implements AfterViewInit{
    elementState = 'hidden';
    constructor() {
        this.observeElement();
      }
    
      observeElement() {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
                console.log('ok');
                
              this.elementState = 'visible';
            }
          });
        }, { threshold: 0.1 });
    
        const target = document.querySelector('.animated-element');
        if (target) {
            console.log(target);
            
          observer.observe(target);
        }
      }

  id = "tsparticles";
  myStyle: Object = {
    'position': 'absolute',
    'width': '100%',
    'height': '100%',
    'z-index': -1,
    'top': 0,
    'left': 0,
    'right': 0,
    'bottom': 0,
  };
  @Output() contact_Me = new EventEmitter<string>();

    /* or the classic JavaScript object */
    particlesOptions = {
        background: {
            color: {
                value: "transparent",
            },
            
        },
        fpsLimit: 120,
        interactivity: {
            events: {
                onClick: {
                    enable: true,
                    mode: ClickMode.push,
                },
                onHover: {
                    enable: false,
                    mode: HoverMode.repulse,
                },
                resize: true,
            },
            modes: {
                push: {
                    quantity: 4,
                },
                repulse: {
                    distance: 200,
                    duration: 0.4,
                },
            },
        },
        particles: {
            color: {
                value: "#000",
            },
            links: {
                color: "#000",
                distance: 150,
                enable: true,
                opacity: 0.3,
                width: 1,
            },
            move: {
                direction: MoveDirection.none,
                enable: true,
                outModes: {
                    default: OutMode.bounce,
                },
                random: false,
                speed: 3,
                straight: false,
            },
            number: {
                density: {
                    enable: true,
                    area: 800,
                },
                value: 100,
            },
            opacity: {
                value: 0.5,
            },
            shape: {
                type: "circle",
            },
            size: {
                value: { min: 1, max: 5 },
            },
        },
        detectRetina: true,
        fullScreen: {
          enable: false,
          zIndex: -1 // or any value is good for you, if you use -1 set `interactivity.detectsOn` to `"window"` if you need mouse interactions
        },
        
    };

    particlesLoaded(container: Container): void {
        console.log(container);
    }

    async particlesInit(engine: Engine): Promise<void> {
        console.log(engine);

        // Starting from 1.19.0 you can add custom presets or shape here, using the current tsParticles instance (main)
        // this loads the tsparticles package bundle, it's the easiest method for getting everything ready
        // starting from v2 you can add only the features you need reducing the bundle size
        // await loadFull(engine);
        await loadSlim(engine);
    }

    ngAfterViewInit(): void {
      // Access the canvas and apply custom styles
      const canvas = document.querySelector(`canvas`) as HTMLCanvasElement;
      if (canvas) {
        canvas.style.position = 'absolute';
        canvas.style.zIndex = '-1';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
      }
    }
    downloadFile(): void {
        // Path to the file in the assets folder
        const filePath = '../../assets/cv/Reda-AABBAR-CV.pdf'; // Adjust the path and filename accordingly
    
        // Create a temporary link element
        const link = document.createElement('a');
        link.href = filePath;
        link.download = 'Reda-AABBAR-CV.pdf'; // Set the desired filename for download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      goTo(url : string){
        window.open(url);
      }

      contactMe(){
        this.contact_Me.emit('contact');
      }
}
