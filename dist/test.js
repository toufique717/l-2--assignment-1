"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const formatValue = (value) => {
    if (typeof value === "string") {
        return value.toUpperCase();
    }
    else if (typeof value === "number") {
        return value * 10;
    }
    else if (typeof value === "boolean") {
        return !value;
    }
};
const getLength = (value) => {
    if (typeof value === "string") {
        return value.length;
    }
    else if (Array.isArray(value)) {
        return value.length;
    }
};
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    getDetails() {
        return `'Name: ${this.name}, Age: ${this.age}'`;
    }
}
const filterByRating = (value) => {
    const myArray = value.filter(rating => rating.rating >= 4);
    return myArray;
};
const filterActiveUsers = (user) => {
    const activeuser = user.filter(activeuser => activeuser.isActive == true);
    return activeuser;
};
const printBookDetails = (value) => {
    const mybook = value.isAvailable ? "yes" : "no";
    return `Title: ${value.title}, Author:${value.author} , Published: ${value.publishedYear}, Available: ${mybook} `;
};
const getUniqueValues = (array1, array2) => {
    const mergedArray = [];
    for (let i = 0; i < array1.length; i++) {
        const value = array1[i];
        if (value !== undefined && mergedArray.indexOf(value) === -1) {
            mergedArray.push(value);
        }
    }
    for (let j = 0; j < array2.length; j++) {
        const value = array2[j];
        if (value !== undefined && mergedArray.indexOf(value) === -1) {
            mergedArray.push(value);
        }
    }
    return mergedArray;
};
const calculateTotalPrice = (value) => {
    const productprice = (value.reduce((sum, productdetails) => {
        const rawprice = productdetails.price;
        const productquantity = productdetails.quantity;
        const productdiscount = productdetails.discount ?? 0;
        const pricebeforerawprice = rawprice * productquantity;
        const discountamount = pricebeforerawprice * (productdiscount / 100);
        const finalprice = pricebeforerawprice - discountamount;
        return finalprice + sum;
    }, 0));
    return productprice;
};
//# sourceMappingURL=test.js.map