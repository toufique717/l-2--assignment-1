var formatValue = function (value) {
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
var getLength = function (value) {
    if (typeof value === "string") {
        return value.length;
    }
    else if (Array.isArray(value)) {
        return value.length;
    }
};
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    Person.prototype.getDetails = function () {
        return "'Name: ".concat(this.name, ", Age: ").concat(this.age, "'");
    };
    return Person;
}());
var filterByRating = function (value) {
    var myArray = value.filter(function (rating) { return rating.rating >= 4; });
    return myArray;
};
var filterActiveUsers = function (user) {
    var activeuser = user.filter(function (activeuser) { return activeuser.isActive == true; });
    return activeuser;
};
var printBookDetails = function (value) {
    var mybook = value.isAvailable ? "yes" : "no";
    return "Title: ".concat(value.title, ", Author:").concat(value.author, " , Published: ").concat(value.publishedYear, ", Available: ").concat(mybook, " ");
};
var getUniqueValues = function (array1, array2) {
    var mergedArray = [];
    for (var i = 0; i < array1.length; i++) {
        var value = array1[i];
        if (value !== undefined && mergedArray.indexOf(value) === -1) {
            mergedArray.push(value);
        }
    }
    for (var j = 0; j < array2.length; j++) {
        var value = array2[j];
        if (value !== undefined && mergedArray.indexOf(value) === -1) {
            mergedArray.push(value);
        }
    }
    return mergedArray;
};
var calculateTotalPrice = function (value) {
    var productprice = (value.reduce(function (sum, productdetails) {
        var _a;
        var rawprice = productdetails.price;
        var productquantity = productdetails.quantity;
        var productdiscount = (_a = productdetails.discount) !== null && _a !== void 0 ? _a : 0;
        var pricebeforerawprice = rawprice * productquantity;
        var discountamount = pricebeforerawprice * (productdiscount / 100);
        var finalprice = pricebeforerawprice - discountamount;
        return finalprice + sum;
    }, 0));
    return productprice;
};
