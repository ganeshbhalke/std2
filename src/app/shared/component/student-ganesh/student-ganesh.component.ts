import { Component, OnInit } from '@angular/core';
import { Istd2 } from '../../modules/student';
import { SnackBarService } from '../../service/snack-bar.service';

@Component({
  selector: 'app-student-ganesh',
  templateUrl: './student-ganesh.component.html',
  styleUrls: ['./student-ganesh.component.scss']
})
export class StudentGaneshComponent implements OnInit {

 
   studentArr! :Array<Istd2>
  constructor(private _snackbar:SnackBarService) { }

  getedit!:Istd2

  ngOnInit(): void {
this.studentArr = []  
}

  onaddstud(stud:Istd2){
    this.studentArr.push(stud)
    this._snackbar.opensnackbar(`Student Information Added Successfully!!!`)
  }

  onremove(sid:string){
    let getindex = this.studentArr.findIndex(t=>t.id===sid)
    this.studentArr.splice(getindex,1)
    this._snackbar.opensnackbar(`Student Information Delete Successfully!!!`)
  }

  onedit(edit:Istd2){
this.getedit=edit
  }

  updated(ustudent:Istd2){
    let getindex = this.studentArr.findIndex(t=>t.id===ustudent.id)
    this.studentArr[getindex]=ustudent
    this._snackbar.opensnackbar(`Student Information Updated Successfully!!!`)
  }

}
