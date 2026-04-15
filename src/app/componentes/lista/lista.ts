import { Component } from '@angular/core';
import { Factura, tipoFactura } from '../../clases/factura';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lista',
  imports: [CommonModule,FormsModule],
  templateUrl: './lista.html',
  styleUrl: './lista.scss',
})
export class Lista {
  public miFactura:Factura;
  public tipo:String="text";
  public EtipoFactura = tipoFactura;
  constructor(){
    this.miFactura = new Factura(new Date(),1 ,tipoFactura.C,"Consumidor final");
    }
  
  mostrarLetra(valor:tipoFactura):string{
    return valor==tipoFactura.A?"A":valor==tipoFactura.B?"B":"C";
    }

  agregarDetalle(){
    this.miFactura.neto += 3500;
    this.miFactura.calcularTota();
    }

  guardar(){
    console.info(this.miFactura);
  }

  cambiarTipo(){
   switch (this.tipo) {
    case "text":
      this.tipo= "color"
      break;
      case "color":
      this.tipo= "date"
      break;
      case "date":
      this.tipo= "button"
      break;
      case "button":
      this.tipo= "checkbox"
      break;
   
    default:
      this.tipo= "text"
      break;
   }
  }

}
