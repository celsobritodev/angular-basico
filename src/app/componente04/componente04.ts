import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-componente04',
    standalone: true,
  imports: [CommonModule],
  templateUrl: './componente04.html',
  styleUrl: './componente04.css'
})

export class Componente04 {

// Funcao para exibir ou ocultar o quadraodo
acao() {
 this.exibir = !this.exibir;
 
/*  if (this.exibir===true) {
  this.exibir = false;
 } else {
  this.exibir = true;
 } */
}



  // Variavel para exibir ou ocultar o quadrado
  exibir: boolean = false;

}
