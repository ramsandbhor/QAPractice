var marks = Array(6)
var marks = new Array(20,21,30,25,45,56)

var marks = [20,21,30,25,45,56]
console.log(marks[3])  //get the value of 3rd indec of array

marks[2]=33
console.log(marks)

console.log(marks.length)  // get the length of array

marks.push(64)  //add element at last
console.log(marks)

marks.pop() //Delete element from last

marks.unshift(22)  //add element at beginning
console.log(marks)

console.log(marks.indexOf(45))  //get the index of element

var sum = 0
for(let i=0;i<marks.length;i++)
{
    sum = sum + marks[i]   
}
console.log(sum)



//reduce filter map
let total = marks.reduce((sum,marks)=>sum+marks,0)
console.log(total)

//create new array with even numbers 
var scores = [12,15,16,45,13,42]
var evenscore=[]
for(let i=0;i<scores.length; i++)
{
    if(scores[i]%2==0)
    {
        evenscore.push(scores[i])
    }
}
console.log(evenscore)

//by filter
let newsc = scores.filter(scores=>scores%2==0)
console.log(newsc)

//map
let multi=newsc.map(scores=>scores*3)
console.log(multi)


//sort

var fruits = ['apple', 'mango', 'banana', 'grapes']
fruits.sort()
console.log(fruits)

let scores1 = [5,8,0006,1,004,9] // it will fail if we add number with prefix 0 like 002,005
console.log(scores1.sort())                  // So, we have below logic

console.log(scores1.sort((a,b)=>a-b))

console.log(scores1.sort((a,b)=>b-a))

console.log(fruits.reverse())