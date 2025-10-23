import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile-info',
  imports: [ CommonModule],
  templateUrl: './profile-info.html',
  styleUrl: './profile-info.css',
})
export class ProfileInfo {
nome: string = 'Franciele Neves';
titulo: string = 'Desenvolvedora Front-End';
descricao: string ='Estou a disposição para novos desafios.';
skills: string[] = ['HTML', 'CSS', 'TypeScript', 'Angular'];
}
