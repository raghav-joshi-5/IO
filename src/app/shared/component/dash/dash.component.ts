import { Component } from '@angular/core';
import { FormComponent } from "../form/form.component";
import { TableComponent } from "../table/table.component";

@Component({
  selector: 'app-dash',
  standalone: true,
  imports: [FormComponent, TableComponent],
  templateUrl: './dash.component.html',
  styleUrl: './dash.component.scss'
})
export class DashComponent {

}
