class Node {
  constructor(value) {
    this.data = value
    this.next = null
  }
}

class Queue {
  constructor() {
    this.front = null
    this.rear = null
    this.size = 0
  }

  enqueue(value) {
    let new_node = new Node(value)
    if (this.front == null && this.rear == null) {
      this.front = new_node
      this.rear = new_node
    } else {
      this.rear.next = new_node
      this.rear = new_node
    }
    this.size++
  }

  dequeue() {
    if (this.size == 0) {
      return null
    }
    let value = this.front.data
    if (this.front == this.rear) {
      this.front = null
      this.rear = null
    } else {
      this.front = this.front.next
    }
    this.size--
    return value
  }

  showFront() {
    return this.front ? this.front.data : null
  }

  showRear() {
    return this.rear ? this.rear.data : null
  }

  display() {
    let current = this.front
    while (current != null) {
      console.log(current.data)
      current = current.next
    }
  }
}

// let queue=new Queue()
// queue.enqueue(10)
// queue.enqueue(20)
// queue.enqueue(30)
// queue.dequeue()
// queue.display()
// console.log(queue.showFront())
// console.log(queue.showRear())
