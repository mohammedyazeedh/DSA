class Node{
    constructor(value){
        this.data=value
        this.next=null
        this.prev=null
    }
}

class LinkedList{
    constructor(){
        this.head=null
        this.tail=null
        this.size=0
    }
    
    insert(value){
        let new_node=new Node(value)
        if(this.head==null && this.tail==null){
            this.head=new_node
            this.tail=new_node
            new_node.next=new_node
            new_node.prev=new_node
        }
        else{
            this.tail.next=new_node
            new_node.prev=this.tail
            this.tail=new_node
            this.tail.next=this.head
            this.head.prev=this.tail
        }
        this.size++
    }
    
    display(){
        let count=0
        let current=this.head
        while(count<this.size){
            console.log(current.data)
            current=current.next
            count++
        }
    }
}

// let list=new LinkedList()
// list.insert(10)
// list.insert(20)
// list.insert(30)
// list.display()
