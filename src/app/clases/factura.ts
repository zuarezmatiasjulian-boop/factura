export class Factura {
    calcularTota() {
      this.iva = this.neto * 0.21;
      this.total = this.iva + this.neto;
    }
    public fecha:Date;
    public tipo:tipoFactura;
    public numero:number;
    public iva: number=0;
    public total:number=0;
    public neto:number=0;
    public receptor:string;

    constructor(fecha:Date,numero:number,tipo:tipoFactura,receptor:string){
    this.fecha = fecha;
    this.numero = numero;
    this.tipo = tipo;
    this.receptor = receptor;
   }
}



export enum tipoFactura{
    A ='A',
    B ='B',
    C='C'
}
