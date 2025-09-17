import { Component, OnInit } from '@angular/core';
import { StdService } from '../../service/std.service';
import { Istudent } from '../../model/stdinterface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent implements OnInit {
  stdArray: Istudent[] = [];

  constructor(private _stdService: StdService) {}

  ngOnInit(): void {
    this._stdService.students$.subscribe((students) => {
      this.stdArray = students;
    });
  }

  onEdit(student: Istudent) {
    this._stdService.setEditStudent(student);
  }

  deleteStudent(id: string) {
    this._stdService.deleteStd(id);
  }
}
