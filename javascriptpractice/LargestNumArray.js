let arr = [10,45,65,23,78,11]
let max = arr[0];

for(let i=1; i<arr.length;i++)
{
    if(arr[i]>max){  //45>10,  65>45, 23>65, 
        max=arr[i];
    }
}
console.log(max);