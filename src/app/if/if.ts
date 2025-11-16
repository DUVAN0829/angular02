import { CommonModule} from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-if',
  imports: [CommonModule],
  templateUrl: './if.html',
  styleUrl: './if.scss',
})
export class If {
  protected isVisible : boolean = true
}
