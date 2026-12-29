class Queue{
    constructor(){
        this.queue=[]
    }

    enqueue(value){
        this.queue.push(value)
    }

    dequeue(){
        if(this.queue.length==0){
            return null
        }
        let value=this.queue.shift()
        return value
    }

    front(){
        return this.queue.length>0?this.queue[0]:null
    }

    rear(){
        return this.queue.length>0?this.queue[this.queue.length-1]:null
    }
    
    display(){
        for(let i=0;i<this.queue.length;i++){
            console.log(this.queue[i])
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