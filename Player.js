class Player {
    constructor(name) {
        this.name = name;
        this.nums = [1,2,3,4,5,6,7,8,9,10,11,12];
    }
    
    has(n) {
        return this.nums.includes(n);
    }
    
    remove(n) {
        let i = this.nums.indexOf(n);
        if (i !== -1) {
            this.nums.splice(i, 1);
            return true;
        }
        return false;
    }
    
    win() {
        return this.nums.length === 0;
    }
}