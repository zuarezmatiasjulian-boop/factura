import { Component } from '@angular/core';
import { Factura, tipoFactura} from '../../clases/factura';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DetalleFactura } from '../../clases/detalle-factura';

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
  public claseCuerpo: string ='cuerpo';
 

  constructor(){
    this.miFactura = new Factura(new Date(),1 ,tipoFactura.C,"Consumidor final");
   
    }
  
  mostrarLetra(valor:tipoFactura):string{
    return valor==tipoFactura.A?"A":valor==tipoFactura.B?"B":"C";
    }

  agregarDetalle(){
    //se usa PUSH para AGREGAR y un POP para SACAR
    this.miFactura.items.push(<DetalleFactura>{cantidad:1,descripcion:'producto1',precioUnitario:2500});
    //this.miFactura.neto += 3000;

    this.miFactura.calcularTota();
    }

  guardar(){
    console.info(this.miFactura);
  }
  get claseFondo(): string {
  switch (this.miFactura.tipo) {
    case tipoFactura.A:
      return "fondo";
    case tipoFactura.B:
      return "fondo-dos";
    case tipoFactura.C:
      return "fondo-tres";
    default:
      return "fondo";
  }
}
  
}
