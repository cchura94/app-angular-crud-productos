import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Producto } from './producto/producto';

export const routes: Routes = [
    {
        path: "",
        component: Inicio
    },
    {
        path: "productos",
        component: Producto
    }
];
