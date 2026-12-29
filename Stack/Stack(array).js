class Stack{
   constructor(){
       this.stack=[]
   }
    
    push(value){
       this.stack.push(value)
    }
    
    pop(){
        if(this.stack.length==0){
            return null
        }
        let value=this.stack.pop()
        return value
    }

    peek(){
        return this.stack.length>0?this.stack[this.stack.length-1]:null
    }
    
    display(){
    for(let i=0;i<this.stack.length;i++){
        console.log(this.stack[i])
    }
  }
    
}

// let stack=new Stack()
// stack.push(10)
// stack.push(20)
// stack.push(30)
// stack.pop()
// stack.display()
// console.log(stack.peek())