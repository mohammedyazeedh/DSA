class HashTable{
    constructor(){
        this.table=new Array(10)
    }
    
    getIndex(key){
        let total=0
        for(let i=0;i<key.length;i++){
            total+=key.charCodeAt(i)
        }
        return total%this.table.length
    }
    
    insert(key,value){
        let index=this.getIndex(key)
        let startIndex=index
        while(this.table[index]!=undefined){
            index=(index+1)%this.table.length
            if(index==startIndex){
                console.log("Slot not available")
                return
            }
        }
        this.table[index]={key,value}
    }

    get(key){
        let index=this.getIndex(key)
        let startIndex=index
        while(this.table[index]!=undefined){
            if(this.table[index].key==key){
                return this.table[index].value
            }
            index=(index+1)%this.table.length
            if(index==startIndex){
               break
            }
        }
        return null
    }
    
}

// let hash=new HashTable()
// hash.insert("cat","cat is good")
// hash.insert("car","car is good")
// hash.insert("tac","tac is good")
// console.log(hash.get("cat")) 
// console.log(hash.get("car"))
// console.log(hash.get("tac"))