import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-mat-dialog',
  templateUrl: './mat-dialog.component.html',
  styleUrls: ['./mat-dialog.component.scss']
})
export class MatDialogComponent implements OnInit {


  
 getmsg!:string
  constructor(private _matdilog:MatDialogRef<MatDialogComponent>,
    @Inject(MAT_DIALOG_DATA) msg:string
  ) { this.getmsg=msg}

  ngOnInit(): void {
  }

  onclick(falg:boolean){
this._matdilog.close(falg)
  }


}
