let person=
{
    firstname:'ram',
    lastname:'sandbhor'
}
console.log(person.firstname)
console.log(person['lastname'])

person.gender='male'

console.log(person)

///check if property exist

console.log('gender' in person)

//print all value

for(let key in person)
{
    console.log(person[key])
}

////////////concatinate

let data = {
    fname: 'Akash',
    lname: 'Sharma',
    age: 30,
    full : function()
    {
        return(this.fname + " " + this.lname);
    }
}
console.log(data.full())