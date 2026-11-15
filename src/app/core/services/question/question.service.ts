import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Question } from '../../../contact-me/Question';
import { Observable } from 'rxjs';
import { environment } from '../../../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class QuestionService {
  private apiUrl = environment.apiUrl;
  private endPoint = 'api/questions'
  constructor(private http : HttpClient) { }

  addQestion(question: Question): Observable<Question>{
    return this.http.post<Question>(`${this.apiUrl}/${this.endPoint}`,question);
  }
}
