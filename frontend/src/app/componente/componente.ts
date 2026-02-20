import { Component } from '@angular/core';
import { Comment } from '@angular/compiler';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-componente',
  imports: [],
  templateUrl: './componente.html',
  styleUrl: './componente.css',
})
export class Componente {
   nombre: string = 'Maicol';
    cambiarNombre() 
    { if (this.nombre === 'Maicol')
       { this.nombre = 'Andres'; }
        else { this.nombre = 'Maicol'; } } } 