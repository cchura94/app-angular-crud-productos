import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-producto',
  imports: [ReactiveFormsModule],
  templateUrl: './producto.html',
  styleUrl: './producto.css',
})
export class Producto {
  
  constructor(){
    this.productos.set(JSON.parse(localStorage.getItem("productos") || "[]"))
  }

  productos = signal<any>([]);

  productoForm = new FormGroup({
    nombre: new FormControl("", [Validators.minLength(3), Validators.required]),
    precio: new FormControl("", [Validators.required]),
    cantidad: new FormControl("", [Validators.required]),
    imagen: new FormControl(""),
    descripcion: new FormControl("", [Validators.required]),
  });

  funGuardarProducto(){
    this.productos.set([...this.productos(), this.productoForm.value]);

    localStorage.setItem("productos", JSON.stringify(this.productos()))
  }


}
