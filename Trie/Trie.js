class TrieNode{
    constructor(){
        this.children={}
        this.isEnd=false
    }
}

class Trie{
    constructor(){
        this.root=new TrieNode
    }
    insert(word){
        let current=this.root
        for(let i of word){
            if(current.children[i]){
                current=current.children[i]
            }
            else{
                current.children[i]=new TrieNode()
                current=current.children[i]
            }
        }
        current.isEnd=true
    }
    search(word){
        let current=this.root
        for(let i of word){
            if(!current.children[i]){
                return false
            }
            current=current.children[i]
        }
        return current.isEnd==true?true:false
    }
    startsWith(word){
        let current=this.root
        for(let i of word){
            if(!current.children[i]){
                return false
            }
            current=current.children[i]
        }
        return true
    }

    autoComplete(prefix){
        let current=this.root
        for(let i of prefix){
            if(!current.children[i]){
                return []
            }
            current=current.children[i]
        }

        let result=[]

        function traverse(node,word){
            if(node.isEnd==true){
                result.push(word)
            }
            for (let i in node.children){
                traverse(node.children[i],word+i)
            }
        }
        traverse(current,prefix)
        return result
    }
}

// let trie=new Trie()
// trie.insert("car")
// trie.insert("carry")
// trie.insert("carrying")
// console.log(trie.search("carryi"))
// console.log(trie.startsWith("carryi"))
// console.log(trie.autoComplete("car"))