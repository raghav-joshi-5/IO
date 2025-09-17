import { Injectable } from '@angular/core';
import { Istudent } from '../model/stdinterface';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';

@Injectable({
  providedIn: 'root',
})
export class StdService {
  private studentsSource = new BehaviorSubject<Istudent[]>([]);
  students$ = this.studentsSource.asObservable();

  private editStudentSource = new BehaviorSubject<Istudent | null>(null);
  editStudent$ = this.editStudentSource.asObservable();

  constructor() {}

  addStd(student: Istudent) {
    const current = this.studentsSource.getValue();
    this.studentsSource.next([...current, student]);
  }

  updateStd(student: Istudent) {
    const updated = this.studentsSource
      .getValue()
      .map((s) => (s.id === student.id ? student : s));
    this.studentsSource.next(updated);
  }

  deleteStd(id: string) {
    const filtered = this.studentsSource.getValue().filter((s) => s.id !== id);
    this.studentsSource.next(filtered);
  }

  setEditStudent(student: Istudent) {
    this.editStudentSource.next(student);
  }
}
