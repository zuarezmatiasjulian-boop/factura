import { Component } from '@angular/core';
import { Factura, tipoFactura} from '../../clases/factura';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DetalleFactura } from '../../clases/detalle-factura';
import { RouterLink } from "@angular/router";
import { FacturaService } from '../../servicios/factura-service';

@Component({
  selector: 'app-lista',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './lista.html',
  styleUrl: './lista.scss',
})
export class Lista {
  public facturas: Array<Factura> = [];
  constructor(public servicio:FacturaService){
      this.facturas = servicio.retornarFacturas();
  }
}
