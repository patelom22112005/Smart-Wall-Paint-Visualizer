import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin.html',
  styleUrl: './admin.scss'
})
export class Admin implements OnInit {
  shades = [
    { name: 'Ocean Breeze Blue', hex: '#3b82f6', brand: 'Asian Paints', finish: 'Matte' },
    { name: 'Sage Forest Green', hex: '#2e7d52', brand: 'Berger', finish: 'Silk' },
    { name: 'Warm Terracotta', hex: '#c85a32', brand: 'Nerolac', finish: 'Matte' },
    { name: 'Royal Mustard', hex: '#d99b26', brand: 'Dulux', finish: 'Glossy' }
  ];

  newName = '';
  newHex = '#1f6e43';
  newBrand = 'Asian Paints';
  newFinish = 'Matte';
  totalSavedDesigns = 0;

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      const saved = JSON.parse(localStorage.getItem('savedDesigns') || '[]');
      this.totalSavedDesigns = saved.length;
    }
  }

  addShade(): void {
    if (!this.newName.trim()) return;
    this.shades.push({
      name: this.newName,
      hex: this.newHex,
      brand: this.newBrand,
      finish: this.newFinish
    });
    this.newName = '';
  }

  removeShade(index: number): void {
    this.shades.splice(index, 1);
  }
}