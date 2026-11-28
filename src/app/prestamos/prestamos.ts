import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface implemento {
  id_implemento:number,
  nombre:string,
  categoria:string,
  cantidad:number
}
interface prestamo {
  id_prestamo:number,
  nombreResponsable:string,
  implemento:string,
  estado:string,
  cantidad:number
}
@Component({
  imports: [FormsModule],
  selector: 'app-prestamos',
  styleUrl: './prestamos.css',
  templateUrl: './prestamos.html',
})
export class Prestamos {
  implementos:implemento[] = [
    {id_implemento:1, nombre:"futbol", categoria:"deporte de equipo", cantidad:3},
    {id_implemento:2, nombre:"baloncesto", categoria:"deporte de equipo", cantidad:2},
    {id_implemento:3, nombre:"raquetaT", categoria:"deporte individual", cantidad:4},
    {id_implemento:4, nombre:"cuerda", categoria:"acondicionamiento fisico", cantidad:5}
  ]; 
  prestado:prestamo[]=[];
  id = 1;
  responsable= "";
  implemento = "";
  cantidadS = 0;

  variable = true;
  estado="";

  mensaje = "";
  mensajeError = ""
  consultar_implementos(nombrePedido:string){
    for(const imp of this.implementos){
      if(imp.nombre === nombrePedido){
        imp.cantidad = imp.cantidad - this.cantidadS
        return imp
      }
    }
    return undefined
  }
  solicitarImplemento(): void {
  this.mensaje = '';
  this.mensajeError = '';

  if (
    this.responsable.trim() === '' ||
    this.implemento === '' ||
    this.cantidadS <= 0
  ) {
    this.mensaje = 'Debe completar todos los campos y digitar una cantidad mayor a 0.';
    return;
  }

  const encontrado = this.consultar_implementos(this.implemento);

  if (!encontrado) {
    this.mensaje = 'El implemento seleccionado no existe.';
    return;
  }

  if (this.cantidadS > encontrado.cantidad) {
    this.mensaje = `La cantidad solicitada (${this.cantidadS}) supera la disponibilidadd   (${encontrado.cantidad}).`;
    return;
  }

  encontrado.cantidad -= this.cantidadS;

  const nuevaSolicitud: prestamo = {
    id_prestamo: this.id,
    nombreResponsable: this.responsable.trim(),
    implemento: this.implemento,
    estado: 'Pendiente',
    cantidad: this.cantidadS,
  };

  this.prestado.push(nuevaSolicitud);
  this.id++;
  this.responsable = '';
  this.implemento = '';
  this.cantidadS = 0;
}

  devolverImplementos(idPrestamo: number): void {
    for (const reg of this.prestado) {
      if (reg.id_prestamo === idPrestamo) {
        if (reg.estado === 'Devuelto') {
          return;
        }

        const imp = this.consultar_implementos(reg.implemento);
        if (imp) {
          imp.cantidad += reg.cantidad;
        }

        reg.estado = 'Devuelto';
        return;
      }
    }
  }

  get totalRegistros(): number {
    return this.prestado.length;
  }

  get pendientesDevolucion(): number {
    let contadorP = 0;
    for (const penD of this.prestado) {
      if (penD.estado === 'Pendiente') {
        contadorP++;
      }
    }
    return contadorP;
  }

  get contarDevolucion(): number {
    let contadorD = 0;
    for (const contD of this.prestado) {
      if (contD.estado === 'Devuelto') {
      contadorD++;
    }
  }
  return contadorD;
}
}