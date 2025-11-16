import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-for',
  imports: [CommonModule],
  templateUrl: './for.html',
  styleUrl: './for.scss',
})
export class For {

  fruits: string[] = ['Apples', 'Pineapple', 'Watermelon', 'Orange']

}
