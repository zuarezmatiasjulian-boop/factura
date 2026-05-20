import { elementAt } from "rxjs";
import { DetalleFactura } from "./detalle-factura";

export class Factura {
    
    public fecha:Date;
    public tipo:tipoFactura;
    public numero:number;
    public iva: number=0;
    public total:number=0;
    public neto:number=0;
    public receptor:string;
    public items:Array<DetalleFactura>;

    constructor(fecha:Date,numero:number,tipo:tipoFactura,receptor:string){
    this.fecha = fecha;
    this.numero = numero;
    this.tipo = tipo;
    this.receptor = receptor;
    this.items = new Array<DetalleFactura>();
   }

   calcularTotal() {
    //ciclo todo mi array y cada vez que lo ciclo = SE LE SUMA CANTIDAD X PRECIO
      //metodo de array 
       this.neto = this.items.reduce((acum,item) => {return acum+(item.cantidad * item.precioUnitario); }, 0);
    
      //CALCULA EL IVA
      this.iva = this.neto * 0.21;
      this.total = this.iva + this.neto;

      
    }
}



export enum tipoFactura{
    A ='A',
    B ='B',
    C ='C'
}
