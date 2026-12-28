function reverse(str,index=str.length-1){
    if(index<0){
        return ""
    }
    return str[index]+reverse(str,index-1)
}

// let str="Hello"
// console.log(reverse(str))

function fibo(num){
    if(num<=0){
        return 0
    }
    if(num==1){
        return 1
    }
    return fibo(num-1)+fibo(num-2)
}

// console.log(fibo(5))

function isPallindrome(str,left=0,right=str.length-1){
    if(left>=right){
        return true
    }
    if(str[left]!=str[right]){
        return false
    }
    return isPallindrome(str,left+1,right-1)
}

// let str="civic"
// console.log(isPallindrome(str))

function isPrime(num,div=2){
    if(num<2){
        return false
    }
    if(div>=num){
        return true
    }
    if(num%div==0){
        return false
    }
    return isPrime(num,div+1)
}

// console.log(isPrime(7))
// console.log(isPrime(8))

function LinearSearch(arr,value){
    for(let i=0;i<arr.length;i++){
        if(arr[i]==value){
            return true
        }
    }
    return false
}

// let arr=[1,2,3,4,5,6]
// console.log(LinearSearch(arr,7))

function sum(arr,index=arr.length-1){
    if(index<=0){
        return arr[0]
    }
    return arr[index]+sum(arr,index-1)
}

// let arr=[1,2,3,4]
// console.log(sum(arr))

function factorial(num){
    if(num<=1){
        return 1
    }
    return num*factorial(num-1)
}

// console.log(factorial(5))

function removeEven(arr,index=0,result=[]){
    if(index>=arr.length){
        return result
    }
    if(arr[index]%2==0){
        return removeEven(arr,index+1,result)
    }
    result.push(arr[index])
    return removeEven(arr,index+1,result)
}

// console.log(removeEven([1,2,3,4,5,6]))

function powerOf2(num){
    if(num==1){
        return true
    }
    if(num<1||num%2!=0){
        return false
    }
    return powerOf2(num/2)
}

// console.log(powerOf2(6))