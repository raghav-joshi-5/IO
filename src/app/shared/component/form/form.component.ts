import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { StdService } from '../../service/std.service';
import { UuidService } from '../../service/uuid.service';
import { Istudent } from '../../model/stdinterface';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.scss',
})
export class FormComponent implements OnInit {
  stdForm!: FormGroup;
  isEditMode = false;
  editingStudentId: string | null = null;

  constructor(private _stdService: StdService, private _uuid: UuidService) {}

  ngOnInit(): void {
    this.createForm();

    // subscribe to editStudent observable
    this._stdService.editStudent$.subscribe((student) => {
      if (student) {
        this.stdForm.patchValue(student);
        this.isEditMode = true;
        this.editingStudentId = student.id;
      }
    });
  }

  createForm() {
    this.stdForm = new FormGroup({
      name: new FormControl('', Validators.required),
      lastname: new FormControl('', Validators.required),
      position: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      contact: new FormControl('', Validators.required),
      salary: new FormControl('', [Validators.required, Validators.min(0)]),
    });
  }

  onSubmit() {
    if (!this.stdForm.valid) return;

    const stdObj: Istudent = {
      ...this.stdForm.value,
      id: this.isEditMode ? this.editingStudentId! : this._uuid.generateUuid(),
    };

    if (this.isEditMode) {
      this._stdService.updateStd(stdObj);
      this.isEditMode = false;
      this.editingStudentId = null;
    } else {
      this._stdService.addStd(stdObj);
    }

    this.stdForm.reset();
  }
}
