class Node{
    constructor(value){
        this.data=value
        this.next=null
    }
}

class Stack{
    constructor(){
        this.front=null
        this.rear=null
        this.size=0
    }
    push(value){
        let new_node=new Node(value)
        if(this.front==null && this.rear==null){
            this.front=new_node
            this.rear=new_node
        }
        else{
            this.rear.next=new_node
            this.rear=new_node
        }
        this.size++
        let size=this.size-1
        for(let i=0;i<size;i++){
            let current=this.front
            this.front=this.front.next
            this.rear.next=current
            this.rear=current
            current.next=null
        }
    }
    display(){
        let current=this.front
        while(current!=null){
            console.log(current.data)
            current=current.next
        }
    }
    pop(){
        if(this.front==null){
            return null
        }
        let value=this.front.data
        this.front=this.front.next
        if(this.front==null){
            this.rear=null
        }
        this.size--
        return value?value:null
    }
    peek(){
        let value=this.front
        return value?value.data:null
    }
}

// let stack=new Stack()
// stack.push(10)
// stack.push(20)
// stack.push(30)
// stack.push(40)
// console.log(stack.pop())
// stack.display()
// console.log(stack.peek())