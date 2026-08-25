class Queue {

    constructor() {
        this.items = {};
        this.head = 0;
        this.tail = 0;
    }

    enqueue(value) {
        this.items[this.tail] = value;
        this.tail++;
    }

    dequeue() {
        if (this.isEmpty()) {
            throw new Error('Queue is empty');
        }
        
    }
}