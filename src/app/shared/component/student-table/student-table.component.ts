import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog ,MatDialogConfig} from '@angular/material/dialog';
import { Istd2 } from '../../modules/student';
import { MatDialogComponent } from '../mat-dialog/mat-dialog.component';
@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {

    
@Input() getstudentArr!:Array<Istd2>

@Output() emitremove :EventEmitter<string> =new EventEmitter<string>()
@Output() emitedit :EventEmitter<Istd2> =new EventEmitter<Istd2>()


  constructor(private _matdilog:MatDialog) { }

  ngOnInit(): void {
  }

  onremove(sid:string){

let config = new MatDialogConfig()
config.width='400px',
config.data=`Are You Sure Delete Data`,
config.disableClose=true

let matdilog = this._matdilog.open(MatDialogComponent,config)
matdilog.afterClosed().subscribe(isconform=>{
  if(isconform){
this.emitremove.emit(sid)

  }
})
  }

  onedit(stude:Istd2){
this.emitedit.emit(stude)
  }
}
