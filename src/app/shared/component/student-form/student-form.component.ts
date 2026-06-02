import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Istd2 } from '../../modules/student';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {

  
  @ViewChild('tableform') tableform!:NgForm
  isineditmode:boolean=false

  @Input() getedit!:Istd2

  @Output() emitaddstudent : EventEmitter<Istd2> = new EventEmitter<Istd2>()
  @Output() emitupdatestudent : EventEmitter<Istd2> = new EventEmitter<Istd2>()


  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getedit'].currentValue){
      this.tableform.form.patchValue(this.getedit)
      this.isineditmode=true
    }
  }

  ngOnInit(): void {
  }

  onsubmit(){
    if(this.tableform.valid){
      let studentobj:Istd2={
        ...this.tableform.value,
        id:Date.now().toString()
      }
this.emitaddstudent.emit(studentobj)
this.tableform.reset()

      
    }
  }

  onupdate(){
    let updatestud:Istd2={
      ...this.tableform.value,
      id:this.getedit.id
    }
    this.emitupdatestudent.emit(updatestud)
    this.tableform.reset()
    this.isineditmode=false
  } 
}
