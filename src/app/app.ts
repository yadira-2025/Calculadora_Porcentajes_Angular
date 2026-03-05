import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';  // 👈 AGREGA ESTO

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],  // 👈 AGREGA CommonModule
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  totalCuenta: number = 0;
  porcentaje: number = 10;

  propina: number = 0;
  totalFinal: number = 0;

  calcular() {
    if (this.totalCuenta <= 0) {
      alert("Ingresa un total válido");
      return;
    }

    this.propina = (this.totalCuenta * this.porcentaje) / 100;
    this.totalFinal = this.totalCuenta + this.propina;
  }

}