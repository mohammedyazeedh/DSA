class Queue{
    constructor(){
        this.input=[]
        this.output=[]
    }
    
    transfer(){
        if(this.output.length==0){
            let length=this.input.length
            for(let i=length-1;i>=0;i--){
                this.output.push(this.input.pop())
            }
        }
    }
    
    enqueue(value){
        this.input.push(value)
    }
    
    dequeue(){
        this.transfer()
        if(this.output.length==0){
            return null
        }
        let value=this.output.pop()
        return value
    }
    
    front(){
        this.transfer()
        return this.output.length>0?this.output[this.output.length-1]:null
    }
    
    rear(){
        if(this.input.length>0){
            return this.input[this.input.length-1]
        }
        else if(this.output.length>0){
            return this.output[0]
        }
        return null
    }
    
    display(){
        let outputLength=this.output.length
        for(let i=outputLength-1;i>=0;i--){
            console.log(this.output[i])
        }
        let inputLength=this.input.length
        for(let i=0;i<inputLength;i++){
            console.log(this.input[i])
        }
    }
}

// let queue=new Queue()
// queue.enqueue(10)
// queue.enqueue(20)
// queue.enqueue(30)
// queue.dequeue()
// queue.display()
// console.log(queue.front())
// console.log(queue.rear())