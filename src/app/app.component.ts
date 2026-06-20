import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'job_form 5';

  skillsArr = [
  'HTML',
  'CSS',
  'JS',
  'Angular'
];

@ViewChild('jobForm')jobForm!:NgForm;
OnjobAdd(){
  if(this.jobForm.valid){
    console.log(this.jobForm.controls);
  }
}
}
