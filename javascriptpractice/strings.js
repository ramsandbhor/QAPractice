const Person=require('./classes')

let day= 'Monday '
console.log(day.length)
console.log(day.slice(2,3))
console.log(day[0])

//split string like: Mon  day
let split = day.split('d')
console.log(split[1])

console.log(split[1].length)

console.log(split[1].trim().length)

///
let dy ='23'
let nextdy ='29'
let diff = parseInt(nextdy)-parseInt(dy)
console.log(diff)
diff.toString()


////

let quote = day + "is good day"
console.log(quote)
let newq = quote.indexOf("day",4)
console.log(newq)

///

let count=0;
let value = quote.indexOf("day")
while(value!==-1)
{
    count++
    value=quote.indexOf("day",value+1)
}
console.log(count)

let p = new Person("Chris","Edward")
console.log(p.fullname())