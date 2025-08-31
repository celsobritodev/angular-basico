import { Component } from '@angular/core';

@Component({
  selector: 'app-componente03',
   standalone: true,
  imports: [],
  templateUrl: './componente03.html',
  styleUrl: './componente03.css'
})
export class Componente03 {

imagem:string = 'assets/dia.png';
nomeImagem:string ='Dia';

alterarImagem() {
  if(this.imagem==='assets/dia.png') {
    this.imagem='assets/noite.png';
    this.nomeImagem='Noite';

  } else {
    this.imagem = 'assets/dia.png';
    this.nomeImagem='Dia';
  }
}



}
