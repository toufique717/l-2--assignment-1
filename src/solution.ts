type Format = string | number | boolean ;

const formatValue = (value : Format) =>
{
    if( typeof value === "string")
    {
        return value.toUpperCase();
    }

    else if ( typeof value=== "number")
    {
        return value*10;
    }

     else if( typeof value ==="boolean")
    {
        
        return !value ;
    }


}








type Givevalue = string | Array<any>;

const getLength = (value:Givevalue) =>
{
    if(typeof value === "string")
    {
        return value.length
    }

    else if (Array.isArray(value))
    {
        return value.length;
    }
}






class Person 
{
    name : string;
    age : number;

    constructor(name:string, age : number)
    {
        this.name = name;
        this.age = age;
    }

    getDetails()
    {
         
         return `'Name: ${this.name}, Age: ${this.age}'`
         
    }


}
 






type Filter = Array<
{
    title : string;
    rating : number;
}>


const  filterByRating = (value : Filter) =>
{
    const myArray = value.filter(rating => rating.rating >= 4);
    return myArray;
     
}





 

type Active = Array<
{
    id : number;
        name: string;
        email:string;
        isActive: boolean;
}>
 


const filterActiveUsers = (user : Active) =>
{
    const activeuser = user.filter(activeuser =>activeuser.isActive == true)

    return activeuser;

}



interface Book
{
    title : string;
    author : string;
    publishedYear : number;
    isAvailable : boolean;
}

const printBookDetails = (value : Book) =>
{
    const mybook = value.isAvailable? "yes" : "no" ;
     

    return `Title: ${value.title}, Author:${value.author} , Published: ${value.publishedYear}, Available: ${mybook} `
}




type Myarray = Array<string | number>;

const getUniqueValues = (array1 : Myarray,array2 : Myarray) : Myarray =>
{
    const mergedArray : Myarray = [];
    for(let i = 0 ; i< array1.length;i++ )
        {
            const value = array1[i];

             if (value !== undefined && mergedArray.indexOf(value) === -1) {
            mergedArray.push(value);
        }
           
        }
        


        for(let j = 0 ; j< array2.length;j++ )
        {
            const value = array2[j]
            if(value !== undefined && mergedArray.indexOf(value) === -1)
            {
                mergedArray.push(value);
            }
        }

        return mergedArray;
    
}




type Product =
 
    {
    name : string;
    price :number;
    quantity : number;
    discount? : number;

    } [];
 

const calculateTotalPrice = (value : Product) =>
{
    const productprice = (value.reduce((sum,productdetails) =>{
        
        const rawprice = productdetails.price;
        const productquantity = productdetails.quantity
        const productdiscount = productdetails.discount ?? 0;

        const pricebeforerawprice = rawprice*productquantity;
        const discountamount = pricebeforerawprice*(productdiscount/100);

        const finalprice = pricebeforerawprice - discountamount;
       
        return finalprice + sum ;
    },0))

    return productprice;
}


 
 

