import { Routes } from '@angular/router';
import { Lista } from './componentes/lista/lista';
import { NotFoundError } from 'rxjs';
import { NotFound } from './componentes/not-found/not-found';
import { Principal } from './componentes/principal/principal';
import { FacturasComponent } from './componentes/factura/factura';

export const routes: Routes = [
{path:'',component:Principal},
{path:'lista', component:Lista},
{path:'error',component:Error},
{path:'factura',component:FacturasComponent},
{path:'**',component:NotFound}
];
