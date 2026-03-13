import type  { ApiItem } from "./type"


export type Productrow ={
    id:number,
    title:string,
    price:number
    category:string
}



export function mapper(item:ApiItem):Productrow{
   return{
    id:item.id,
    title:item.title,
    price:item.price,
    category:item.category

   }
}