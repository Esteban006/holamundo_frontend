import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListaProductos } from './lista-productos/lista-productos';

@Component({
  selector: 'app-root',
  imports: [ListaProductos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('productos-frontend');
}
