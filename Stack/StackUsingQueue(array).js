class Stack{
    constructor(){
        this.stack=[]
    }
    push(value){
        this.stack.push(value)
        let size=this.stack.length-1
        for(let i=0;i<size;i++){
            this.stack.push(this.stack.shift())
        }
    }
    pop(){
        let value=this.stack.shift()
        return value?value:null
    }
    peek(){
        return this.stack.length>0?this.stack[0]:null
    }
    display(){
        for(let i=0;i<this.stack.length;i++){
            console.log(this.stack[i])
        }
    }
}


// let s=new Stack()
// s.push(10)
// s.push(20)
// s.push(30)
// s.display()
// console.log(s.pop())
// console.log(s.peek())