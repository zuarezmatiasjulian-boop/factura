import { CommonModule } from '@angular/common';
import { Component, Inject, Injector } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Factura, tipoFactura } from '../../clases/factura';
import { DetalleFactura } from '../../clases/detalle-factura';
import { RouterLink } from "@angular/router";
import { FacturaService } from '../../servicios/factura-service';

@Component({
  selector: 'app-facturas',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './factura.html',
  styleUrl: './factura.scss',
})

export class FacturasComponent {


  public miFactura:Factura;
  public tipo:String="text";
  public EtipoFactura = tipoFactura;
  public claseCuerpo: string ='cuerpo';

 
 
  constructor(public servicio: FacturaService){this.miFactura = new Factura(new Date(),servicio.obtenerProximoNumero(),tipoFactura.C,"Consumidor final");
   
    }
  
  mostrarLetra(valor:tipoFactura):string{
    return valor==tipoFactura.A?"A":valor==tipoFactura.B?"B":"C";
    }

  agregarDetalle(){
    //se usa PUSH para AGREGAR y un POP para SACAR
    this.miFactura.items.push(<DetalleFactura>{cantidad:(this.miFactura.items.length %4)+1,descripcion:'producto1'+(this.miFactura.items.length +1).toString(),precioUnitario:2500});
    //this.miFactura.neto += 3000;

    this.miFactura.calcularTotal();
    }

  guardar(){
    console.info(this.miFactura);
    this.servicio.agregarFactura(this.miFactura);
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

export { Factura };

