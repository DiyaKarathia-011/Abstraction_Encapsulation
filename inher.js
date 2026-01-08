//Prototype-based Inheritance

// function person(name) {
//     this.name = name;
// }

// person.prototype.greet = function() {
//     console.log("Hello, my name is " + this.name);
// }

// function student(name, rollNo) {
//     person.call(this, name); // Inherit properties
//     this.rollNo = rollNo;
// }

// student.prototype = Object.create(person.prototype);
// student.prototype.constructor = student;

// student.prototype.study = function() {
//     console.log(this.name + " is studying.");
// }

// const s1 = new student("Alice", 101);
// s1.greet();
// s1.study();

//Class-based Inheritance

class person {
    constructor(name) {
        this.name = name;
    }

    greet() {
        console.log("Hello, my name is " + this.name);
    }
}

class student extends person {
    constructor(name, rollNo) {
        super(name);
        this.rollNo = rollNo;
    }

    study() {
        console.log(this.name + " is studying.");
    }
 }

 const s2 = new student("Bob", 102);
    s2.greet();
    s2.study();