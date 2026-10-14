const Person = require("./classes");

class pet extends Person
{

    get location()
    {
        return "bluecross"

    }
    constructor(firstname, lastname)
    {
        super(firstname,lastname)
    }
}
let pets = new pet("cat", "dog")

console.log(pets.fullname())
console.log(pets.location)
