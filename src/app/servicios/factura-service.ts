import { Injectable } from '@angular/core';
import { Factura } from '../clases/factura';

@Injectable({
  providedIn: 'root',
})
export class FacturaService {
  private facturas: Array<Factura>=[];


  obtenerProximoNumero(): number {
    this.retornarFacturas();
    return this.facturas.length +1;
  }


  public obtenerFactura(numero:number): Factura | undefined {
 //encuentra 1 y la retorna
    return this.facturas.find(f => f.numero === numero);
//es mas lento busca todas
//return this.facturas.filter(f => f.numero === numero)[0];
  }


  public agregarFactura(factura:Factura){
 this.facturas.push(factura);
 this.persistirFacturas();
  }


   public modificarFactura(factura:Factura){
 const index = this.facturas.findIndex(f => f.numero === factura.numero);
 if(index !== -1){
  this.facturas[index] = factura;
    }
    this.persistirFacturas();
  }


  public retornarFacturas(): Array<Factura>{
   const facturasGuardadas = localStorage.getItem('facturas');
   if(facturasGuardadas){
    this.facturas = <Array<Factura>>(JSON.parse(facturasGuardadas));
   }
    else this.facturas = [];
       return this.facturas;
    }

    private persistirFacturas(){
      localStorage.setItem('facturas', JSON.stringify(this.facturas));
    }
  }

