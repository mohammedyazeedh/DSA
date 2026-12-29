class Node{
    constructor(value){
        this.data=value
        this.left=null
        this.right=null
    }
}

class BST{
    constructor(){
        this.root=null
    }
    
    insert(node,value){
        if(this.root==null){
            this.root=new Node(value)
            return
        }
        if(node==null){
            return
        }
        if(value<node.data){
            if(node.left==null){
                node.left=new Node(value)
                return
            }
            return this.insert(node.left,value)
        }
        else if(value>node.data){
             if(node.right==null){
                node.right=new Node(value)
                return
            }
            return this.insert(node.right,value)
        }
    }
    
    largest(node){
        if(node==null){
            return null
        }
        if(node.right==null){
            return node.data
        }
        return this.largest(node.right)
    }
    
    smallest(node){
        if(node==null){
            return null
        }
        if(node.left==null){
            return node.data
        }
        return this.smallest(node.left)
    }

    search(node,value){
        if(node==null){
            return false
        }
        if(node.data==value){
            return true
        }
        if(value<node.data){
            return this.search(node.left,value)
        }
        else if(value>node.data){
            return this.search(node.right,value)
        }
    }
    
    kthLargest(node,k,count={value:0}){
        if(node==null){
            return null
        }
        let right=this.kthLargest(node.right,k,count)
        if(right!=null){
            return right
        }
        count.value++
        if(count.value==k){
            return node.data
        }
        return this.kthLargest(node.left,k,count)
    }
    
    kthSmallest(node,k,count={value:0}){
        if(node==null){
            return null
        }
        let left=this.kthSmallest(node.left,k,count)
        if(left!=null){
            return left
        }
        count.value++
        if(count.value==k){
            return node.data
        }
        return this.kthSmallest(node.right,k,count)
    }
    
    delete(node,value){
        if(node==null){
            return null
        }
        if(value<node.data){
            node.left=this.delete(node.left,value)
        }
        else if(value>node.data){
            node.right=this.delete(node.right,value)
        }
        else{
            if(node.right==null && node.left==null){
                return null
            }
            else if(node.right==null && node.left!=null){
                return node.left
            }
            else if(node.left==null && node.right!=null){
                return node.right
            }
        }
        return node
    }

    isValid(node,min=-Infinity,max=Infinity){
        if(node==null){
            return true
        }
        if(node.data>=max || node.data<=min){
            return false
        }
        let left=this.isValid(node.left,min,node.data)
        let right=this.isValid(node.right,node.data,max)

        return left&&right
    }
    
    inorder(node){
        if(node==null){
            return
        }
        this.inorder(node.left)
        console.log(node.data)
        this.inorder(node.right)
    }
    
    preorder(node){
        if(node==null){
            return
        }
        console.log(node.data)
        this.preorder(node.left)
        this.preorder(node.right)
    }
    
    postorder(node){
          if(node==null){
            return
        }
        this.postorder(node.left)
        this.postorder(node.right)
        console.log(node.data)
    }
}


// let bst=new BST()
// bst.insert(bst.root,10)
// bst.insert(bst.root,20)
// bst.insert(bst.root,30)
// bst.insert(bst.root,40)
// bst.insert(bst.root,50)
// bst.delete(bst.root,50)
// bst.inorder(bst.root)
// console.log(bst.largest(bst.root))
// console.log(bst.smallest(bst.root))
// console.log(bst.kthLargest(bst.root,2))
// console.log(bst.kthSmallest(bst.root,2))
// console.log(bst.search(bst.root,10))
// console.log(bst.isValid())
