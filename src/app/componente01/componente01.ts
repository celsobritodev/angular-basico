import { Component } from '@angular/core';

@Component({
  selector: 'app-componente01',
  standalone: true,
  imports: [],
  templateUrl: './componente01.html',
  styleUrl: './componente01.css'
})
export class Componente01 {

  nome:string = 'Ralf';
  idade:number = 34;

}
