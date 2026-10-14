const flag = true

if(!(10>5))
{
console.log("Condition satisfied")
}
else
{
console.log("Not satisfied")
}


let i=0
// while(i<10)
// {
//     console.log(i)
//     i++
// }

do
{
i++
}while(i>10);
console.log(i)
console.log("******************")
for(i=1; i<=10; i++)
{
    if(i%2==0 || i%5==0)
    console.log(i)
}
console.log("***********")
let k=0;
for(j=1; j<=10;j++)
{
    if(j%2==0 || j%4==0)
    {
        k++
        console.log(j)
        if(k==2)
        break
    }
}