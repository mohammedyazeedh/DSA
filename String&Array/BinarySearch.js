let arr=[1,2,3,4,5,6,7,8]

function binarySearch(arr,value){
    let left=0
    let right=arr.length-1

    while(left<=right){
        let mid=Math.floor((left+right)/2)
        if(arr[mid]==value){
            return arr[mid]
        }
        if(arr[mid]<value){
            left=mid+1
        }
        else{
            right=mid-1
        }
    }
    return null
}

function recursiveBinarySearch(arr,value,left=0,right=arr.length-1){
    if(left>right){
        return null
    }
    
    let mid=Math.floor((left+right)/2)
    if(arr[mid]==value){
        return arr[mid]
    }
    if(arr[mid]<value){
        return recursiveBinarySearch(arr,value,mid+1,right)
    }
    else{
        return recursiveBinarySearch(arr,value,left,mid-1)
    }
}

// console.log(binarySearch(arr,5))
// console.log(binarySearch(arr,0))
// console.log(recursiveBinarySearch(arr,5))
// console.log(recursiveBinarySearch(arr,0))