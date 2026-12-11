import { Component, HostListener } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatGridListModule } from '@angular/material/grid-list';
import { CommonModule } from '@angular/common';
import { Question } from './Question';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-contact-me',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, MatInputModule, MatFormFieldModule,
    FormsModule, MatGridListModule, CommonModule, MatSnackBarModule],
  templateUrl: './contact-me.component.html',
  styleUrl: './contact-me.component.css'
})
export class ContactMeComponent {
  interested: string = '';
  sending = false;
  question: Question = {
    id: null,
    name: '',
    email: '',
    date: null,
    interestedIn: { id: null, name: '' },
    message: ''
  };
  width = 0;

  private readonly web3formsUrl = 'https://api.web3forms.com/submit';
  private readonly accessKey = 'c9eeab00-1ed4-473f-bb22-99fc7c94936e';

  constructor(private matSnack: MatSnackBar, private http: HttpClient) {
    this.width = window.innerWidth;
  }

  validateEmail(email: string) {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  }

  onInterested(interestedin: string) {
    this.interested = this.interested === interestedin ? '' : interestedin;
  }

  private notify(message: string, type: 'success' | 'danger') {
    this.matSnack.open(message, '', {
      duration: 3000,
      panelClass: [`snack-${type}`]
    });
  }

  onSendQuestion() {
    if (this.sending) return;

    this.question.interestedIn.name = this.interested;

    if (!this.validateEmail(this.question.email)) {
      return this.notify('Invalid email address. Please enter a valid email.', 'danger');
    }
    if (this.question.name.trim() === '') {
      return this.notify('Invalid name. Please enter a valid name.', 'danger');
    }
    if (this.question.message.trim() === '') {
      return this.notify('Message is empty. Please enter a valid message.', 'danger');
    }
    if (this.interested === '') {
      return this.notify('Please select your area of interest.', 'danger');
    }

    this.sending = true;

    this.http.post<{ success: boolean; message: string }>(this.web3formsUrl, {
      access_key: this.accessKey,
      subject: `Portfolio: new message from ${this.question.name}`,
      from_name: this.question.name,
      name: this.question.name,
      email: this.question.email,
      interested_in: this.interested,
      message: this.question.message
    }).subscribe({
      next: (res) => {
        this.sending = false;
        if (res.success) {
          this.notify('Message has been sent successfully!', 'success');
          this.question.name = '';
          this.question.email = '';
          this.question.message = '';
          this.interested = '';
        } else {
          this.notify(res.message || 'Something went wrong.', 'danger');
        }
      },
      error: () => {
        this.sending = false;
        this.notify('Something went wrong. Please try again.', 'danger');
      }
    });
  }

  goTo(url: string) {
    window.open(url);
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.width = (event.target as Window).innerWidth;
  }
}