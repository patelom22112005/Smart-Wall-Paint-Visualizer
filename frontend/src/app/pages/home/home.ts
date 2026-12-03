import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  featuredShades = [
    { name: 'Ocean Breeze Blue', code: '#3b82f6', tag: 'Living Room' },
    { name: 'Sage Forest Green', code: '#2e7d52', tag: 'Bedroom' },
    { name: 'Warm Terracotta', code: '#c85a32', tag: 'Accent Wall' },
    { name: 'Royal Mustard', code: '#d99b26', tag: 'Dining Area' }
  ];
}