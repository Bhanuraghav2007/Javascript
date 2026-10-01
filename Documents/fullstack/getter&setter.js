class Student {

    // Constructor
    constructor(name, age) {
        this._name = name;
        this._age = age;
    }

    // Getter for name
    get name() {
        return this._name;
    }

    // Setter for name
    set name(value) {
        this._name = value;
    }

    // Getter for age
    get age() {
        return this._age;
    }

    // Setter for age
    set age(value) {
        if (value < 0) {
            console.log("Age cannot be negative");
            return;
        }
        this._age = value;
    }
}

const s1 = new Student("Bhanu", 20);

console.log(s1.name);
console.log(s1.age);

s1.name = "Rahul";
s1.age = 22;

console.log(s1.name);
console.log(s1.age);