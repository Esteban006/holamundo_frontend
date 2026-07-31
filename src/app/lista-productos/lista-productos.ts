import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductoService, Producto } from '../producto';

@Component({
  selector: 'app-lista-productos',
  imports: [FormsModule],
  templateUrl: './lista-productos.html',
  styleUrl: './lista-productos.css'
})
export class ListaProductos implements OnInit {
  productos: Producto[] = [];

  nuevoProducto: Producto = { nombre: '', precio: 0 };

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productoService.listar().subscribe({
      next: (data) => this.productos = data,
      error: (err) => console.error('Error al cargar productos', err)
    });
  }

  agregarProducto(): void {
    this.productoService.crear(this.nuevoProducto).subscribe({
      next: () => {
        this.nuevoProducto = { nombre: '', precio: 0 };
        this.cargarProductos();
      },
      error: (err) => console.error('Error al crear producto', err)
    });
  }
}