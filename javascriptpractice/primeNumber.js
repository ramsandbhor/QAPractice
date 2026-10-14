let num=12;
let i;

for(i=2;i<num;i++)
    {
        if(num%i===0)
        {
            console.log("Num is not prime");
            break;
        }
    }
    if(num===i)
    {
        console.log("Num is prime")
    }