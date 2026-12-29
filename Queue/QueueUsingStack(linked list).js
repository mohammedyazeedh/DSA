class Node{
    constructor(value){
        this.data=value
        this.next=null
    }
}

class Stack{
    constructor(){
        this.top=null
        this.size=0
    }
    
    push(value){
        let new_node=new Node(value)
        if(this.top==null){
            this.top=new_node
        }
        else{
            new_node.next=this.top
            this.top=new_node
        }
        this.size++
    }
    
    pop(){
        if(this.top==null){
            return null
        }
        let value=this.top.data
        this.top=this.top.next
        this.size--
        return value
    }
}

class Queue{
    constructor(){
        this.input=new Stack()
        this.output=new Stack()
    }
    
    transfer(){
        if(this.output.size==0){
            while(this.input.size>0){
                this.output.push(this.input.pop())
            }
        }
    }
    
    enqueue(value){
        this.input.push(value)
    }
    
    dequeue(){
        this.transfer()
        if(this.output.size==0){
            return null
        }
        let value=this.output.pop()
        return value
    }

    front(){
       this.transfer()
       return this.output.size>0?this.output.top.data:null
    }

    rear(){
        if(this.input.size>0){
            return this.input.top.data
        }
        else if(this.output.size>0){
            let values=[]
            let current=this.output.top 
            while(current!=null){
                values.push(current.data)
                current=current.next
            }
            return values[values.length-1]
        }
        return null
    }
    
    display(){
        let current=this.output.top
        while(current!=null){
            console.log(current.data)
            current=current.next
        }
        let inputValues=[]
        let current2=this.input.top 
        while(current2!=null){
            inputValues.push(current2.data)
            current2=current2.next
        }
        for(let i=inputValues.length-1;i>=0;i--){
            console.log(inputValues[i])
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