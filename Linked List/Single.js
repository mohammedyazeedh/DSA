class Node{
    constructor(value){
        this.data=value
        this.next=null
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
            this.size++
            return
        }
        this.tail.next=new_node
        this.tail=new_node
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
        let previous=null
        while(current!=null){
            if(current.data==value){
                break
            }
            previous=current
            current=current.next
        }
        if(current==null){
            return
        }
        if(this.head==this.tail){
            this.head=null
            this.tail=null
            this.size--
        }
        else if(this.head==current){
            this.head=this.head.next
            this.size--
        }
        else{
            previous.next=current.next
            this.size--
        }
    }
    
    sum(){
        let sum=0
        let current=this.head
        while(current!=null){
            sum+=current.data
            current=current.next
        }
        return sum
    }
    
    removeMidElement(){
        if(this.head==null && this.tail==null){
            return
        }
        let size=Math.floor(this.size/2)
        let count=0
        let previous=null
        let current=this.head

        while(current!=null){
            if(count>=size){
                break
            }
            previous=current
            current=current.next
            count++
        }

        if(this.head==this.tail){
            this.head=null
            this.tail=null
        }
        else{
            previous.next=current.next
        }
        this.size--
    }
    
    reverse(){
        if(this.head==null || this.tail==this.head){
            return
        }
        let previous=null
        let current=this.head
        while(current!=null){
            let next=current.next
            current.next=previous
            previous=current
            current=next
        }
        let tail=this.tail
        this.tail=this.head
        this.head=tail
    }
    
    removeOdd(){
      let current=this.head
      let previous=null
      while(current!=null){
          if(current.data%2!=0){
              if(this.head==current){
                  this.head=this.head.next
              }
              else{
                  previous.next=current.next
              }
          }
          else{
              previous=current
          }
          current=current.next
      }
        this.tail=previous
    }
    
    isPallindrome(){
        let values=[]
        let current=this.head
        let previous=null
        
        while(current!=null){
            values.push(current.data)
            previous=current
            current=current.next
        }

        if(values.length==0){
            return
        }
        let reversed=[...values].reverse()
        for(let i=0;i<values.length;i++){
            if(values[i]!=reversed[i]){
                return false
            }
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
    
    removeAfterOne(value){
        let current=this.head
        let previous=null
        if(this.head==null || this.head==this.tail){
            return
        }
        while(current!=null && current.next!=null){
             previous=current
            current=current.next
            if(previous.data==value){
                previous.next=current.next
                this.size--
                if(this.tail==current){
                    this.tail=previous
                }
                return
            }
        }
    }
    
    merge(list2){
        let current=list2.head
        if(current==null){
            return
        }
        if(this.head==null && this.tail==null){
            this.head=current
            this.tail=current
            this.size++
            current=current.next
        }
        while(current!=null){
            this.tail.next=current
            this.tail=current
            this.size++
            current=current.next
        }
    }  
}


// let list=new LinkedList()

// list.insert(1)
// list.insert(10)
// list.insert(20)
// list.insert(30)
// list.insert(3)
// list.insert(40)
// list.insert(50)
// list.insert(5)
// list.reverse()
// list.removeOdd()
// list.removeAfterOne(20)
// list.display()
// console.log(list.isPallindrome())
// console.log(list.hasCycle())
// console.log(list.sum())




