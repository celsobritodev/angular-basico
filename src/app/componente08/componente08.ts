import { Component } from '@angular/core';

@Component({
  selector: 'app-componente08',
   standalone: true,
  imports: [],
  templateUrl: './componente08.html',
  styleUrl: './componente08.css'
})

export class Componente08 {
  media: number = 6;

  nomes:string[] = ['Ralf','Ana','Danilo','Camila'];

  linguagem:string = 'CSS';

}
