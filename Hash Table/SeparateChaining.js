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
        if(this.table[index]==undefined){
            this.table[index]=[]
        }
        this.table[index].push([key,value])
    }
    
    get(key){
        let index=this.getIndex(key)
        let bucket=this.table[index]
        if(bucket==undefined){
            return null
        }
        for(let i of bucket){
            if(i[0]==key){
                return i[1]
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