class Node{
    constructor(value){
        this.data=value
        this.right=null
        this.left=null
    }
}

class BinaryTree{
    constructor(){
        this.root=null
    }

    height(node){
        if(node==null){
            return -1
        }
        let left=this.height(node.left)
        let right=this.height(node.right)
        
        return 1+Math.max(left,right)
    }

    depth(node,value){
        if(node==null){
            return -1
        }
        if(node.data==value){
            return 0
        }
        let left=this.depth(node.left,value)
        if(left!=-1){
            return 1+left
        }
        let right=this.depth(node.right,value)
        if(right!=-1){
            return 1+right
        }
        return -1
    }

    countLeafs(node){
        if(node==null){
            return 0
        }
        if(node.right==null && node.left==null){
            return 1
        }
        let left=this.countLeafs(node.left)
        let right=this.countLeafs(node.right)
        return left+right
    }

    sumOfLeafs(node){
        if(node==null){
            return 0
        }
        if(node.right==null && node.left==null){
            return node.data
        }
        let left=this.sumOfLeafs(node.left)
        let right=this.sumOfLeafs(node.right)
        return left+right
    }

    countInternals(node){
        if(node==null){
            return 0
        }
        if(node.right!=null || node.left!=null){
            return 1+this.countInternals(node.left)+this.countInternals(node.right)
        }
        return 0
    }

    sum(node){
        if(node==null){
            return 0
        }
        return node.data+this.sum(node.left)+this.sum(node.right)
    }

    largest(node){
        if(node==null){
            return -Infinity
        }
        return Math.max(node.data,this.largest(node.left),this.largest(node.right))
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

// let tree=new BinaryTree()
// tree.root=new Node(10)
// tree.root.right=new Node(30)
// tree.root.right.right=new Node(60)
// tree.root.right.left=new Node(50)
// tree.root.left=new Node(20)
// tree.root.left.left=new Node(15)
// tree.root.left.right=new Node(25)
// console.log(tree.height(tree.root))
// console.log(tree.depth(tree.root,25))
// console.log(tree.sumOfLeafs(tree.root))
// console.log(tree.countLeafs(tree.root))
// console.log(tree.countInternals(tree.root))
// console.log(tree.sum(tree.root))
// console.log(tree.largest(tree.root))