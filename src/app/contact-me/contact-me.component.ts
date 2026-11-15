import { Component, HostListener } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import {MatGridListModule} from '@angular/material/grid-list';
import { CommonModule } from '@angular/common';
import { Question } from './Question';
import {MatSnackBar, MatSnackBarModule} from '@angular/material/snack-bar'
import { QuestionService } from '../core/services/question/question.service';

@Component({
  selector: 'app-contact-me',
  standalone: true,
  providers:[QuestionService],
  imports: [MatCardModule,MatButtonModule,MatInputModule,MatFormFieldModule,
    FormsModule,MatGridListModule, CommonModule,MatSnackBarModule
  ],
  templateUrl: './contact-me.component.html',
  styleUrl: './contact-me.component.css'
})
export class ContactMeComponent {
    interested : string = '';
    question : Question = {
      id: null,
      name: '',
      email: '',
      date: null,
      interestedIn: {
        id: null,
        name: ''
      },
      message: ''
    }
    width=0;
    /**
     *
     */
    constructor(
      private matSnack :MatSnackBar,
      private questionService : QuestionService
    ) {
      this.width= window.innerWidth
    }
    validateEmail(email : string){
      return String(email)
        .toLowerCase()
        .match(
          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        );
    };


    onInterested(interestedin : string){
      if(this.interested === interestedin){
        this.interested = '';
        return;
      }
      this.interested=interestedin;
    }

    onSendQuestion(){
      this.question.interestedIn.name = this.interested;
      console.log(this.question);
      if (!this.validateEmail(this.question.email)) {
        this.matSnack.open("Invalid email address. Please enter a valid email.",'',{
          duration : 3000,
          panelClass: ['snack-danger']
        });
        
      }else if(this.question.name === ''){
        this.matSnack.open("Invalid name. Please enter a valid name.",'',{
          duration : 3000,
          panelClass: ['snack-danger']
        });
      }else if(this.question.message === ''){
        this.matSnack.open("Message is empty. Please enter a valid message.",'',{
          duration : 3000,
          panelClass: ['snack-danger']
        });
       }else if(this.interested === ''){
        this.matSnack.open("Please select your area of interest.",'',{
          duration : 3000,
          panelClass: ['snack-danger']
        });
      }
       else {
        
        this.questionService.addQestion(this.question).subscribe(
          (data)=>{
            this.matSnack.open("Message has been sent successfully!",'',{
              duration : 3000,
              panelClass: ['snack-success'] 
            });
          }
        );
      }
      
    }
    goTo(url : string){
      window.open(url);
    }

    @HostListener('window:resize', ['$event'])
    onResize(event: Event): void {
    this.width = (event.target as Window).innerWidth;
    // console.log(`Screen width changed to: ${this.currentScreenWidth}px`);
  }
}
