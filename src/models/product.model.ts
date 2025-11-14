export class Product{
    public id?:number;
    public name?:string;
    public price?:number;
    public description?:string;
    public quantity?:number;

    constructor(id:number,name:string,price:number,description:string,quantity:number){
        this.id=id;
        this.description=description;
        this.name=name;
        this.price=price;
        this.quantity=quantity;
    }

    
}
