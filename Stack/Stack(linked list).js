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
        if(this.size==0){
            return null
        }
       let value=this.top.data
       this.top=this.top.next
       this.size--
        return value
    }
    
    display(){
    let current=this.top
    while(current!=null){
        console.log(current.data)
        current=current.next
    }
  }
    
    showPeek(){
        return this.top?this.top.data:null
    }
}

// let stack=new Stack()
// stack.push(10)
// stack.push(20)
// stack.push(30)
// stack.pop()
// console.log(stack.pop())
// stack.display()