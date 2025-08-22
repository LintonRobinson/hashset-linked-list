class Node {
    constructor(bucketIndex,key) {
        this.bucketIndex = bucketIndex;
        this.key = key;
        this.nextNode = null;
    };
}


export default Node;