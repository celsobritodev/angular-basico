import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-componente05',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './componente05.html',
  styleUrl: './componente05.css'
})
export class Componente05 {
  nomes:string[] = ['Ariane','Bruna','Caio','Denis'];

}
