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
        }
        else{
            this.tail.next=new_node
            new_node.prev=this.tail
            this.tail=new_node
        }
        this.size++
    }

    display(){
        let current=this.head
        while(current!=null){
            console.log(current.data)
            current=current.next
        }
    }

    removeByValue(value){
       let current=this.head
        if(this.head==null && this.tail==null){
            return
        }
       while(current!=null){
           if(current.data==value){
            if(this.tail==current){
               this.tail=this.tail.prev
               this.tail.next=null
            }
            else if(this.head==current){
                this.head=this.head.next
                this.head.prev=null
            }
            else{
                let next=current.next
                next.prev=current.prev
                current.prev.next=next
            }
            this.size--
            return
           }
           current=current.next
       }
    }

     sum(){
        if(this.head==null && this.tail==null){
            return null
        }
        let sum=0
        let current=this.head
        while(current!=null){
            sum+=current.data
            current=current.next
        }
        return sum
    }

    removeMidElement(value){
        let size=Math.floor(this.size/2)
        if(this.head==null && this.tail==null ){
            return
        }
        else if(this.head==this.tail){
            this.head=null
            this.tail=null
            this.size--
            return
        }
        
        let current=this.head
        let count=0

        while(current!=null){
            if(count>=size){
                break
            }
            current=current.next
            count++
        }

        if(this.tail==current){
            this.tail=this.tail.prev
            this.tail.next=null
        }
        else{
            let next=current.next
            current.prev.next=next
            next.prev=current.prev
        }
        
        this.size--
    }
   
    reverse(){
        let current=this.head
        while(current!=null){
            let next=current.next
            current.next=current.prev
            current.prev=next
            current=next
        }
        let tail=this.tail
        this.tail=this.head
        this.head=tail
    }

    removeOdd(){
        let current=this.head
        while(current!=null){
            if(current.data%2!=0){
                if(this.head==current){
                    this.head=this.head.next
                    this.head.prev=null
                }
                else if(this.tail==current){
                    this.tail=this.tail.prev
                    this.tail.next=null
                }
                else{
                    current.prev.next=current.next
                    current.next.prev=current.prev
                }
                this.size--
            }
            current=current.next
        }
    }

    isPallindrome(){
        let left=this.head
        let right=this.tail
        let count=0
        if(this.head==null && this.tail==null){
            return false
        }
        else if(this.head==this.tail){
            return true
        }

        while (count<=Math.floor(this.size/2)){
            if(left.data!=right.data){
                return false
            }
            left=left.next
            right=right.prev
            count++
        }
        return true
    }
    
    hasCycle(){
       let slow=this.head
       let fast=this.head
       while(fast!=null && fast.next!=null){
           slow=slow.next
           fast=fast.next.next
           if(slow==fast){
               return true
           }
       }
       return false
   }
    
    cycleBegins(){
        let slow=this.head
        let fast=this.head
        while(fast!=null && fast.next!=null){
            slow=slow.next
            fast=fast.next.next
            if(slow==fast){
                slow=this.head
                while(slow!=fast){
                    slow=slow.next
                    fast=fast.next
                }
                return slow.data
            }
        }
    }

    merge(list2){
        if(list2.head==null){
            return
        }
        if(this.head==null){
            this.head=list2.head
            this.tail=list2.tail
            this.size=list2.size
            return
        }
        this.tail.next=list2.head
        list2.head.prev=this.tail
        this.tail=list2.tail
        this.size=this.size+list2.size
    }
}


// let list=new LinkedList()
// let list2=new LinkedList()
// list.insert(1)
// list.insert(2)
// list.insert(3)
// list.insert(2)
// list.insert(1)
// list2.insert(10)
// list2.insert(20)
// list.merge(list2)
// list.insert(7)
// list.insert(10)
// list.insert(20)
// list.insert(30)
// list.insert(40)
// list.insert(50)
// list.insert(1)
// list.removeByValue(10)
// list.removeMidElement()
// list.reverse()
// list.insert(3)
// list.removeOdd()
// list.display()
// console.log(list.sum())
