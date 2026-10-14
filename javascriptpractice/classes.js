module.exports = class Person
{
    age=25

    get location()
    {
        return "usa"
    }
// Constructor is a method which execute by default when you create the object of class
    constructor(firstname, lastname)
    {
        this.firstname=firstname;
        this.lastname=lastname;
    }

       fullname()
        {
            return (this.firstname + " " + this.lastname)
        }

}


// let p = new Person('Akash', 'sharma')
// console.log(p.age)
// console.log(p.location)
// console.log(p.fullname())