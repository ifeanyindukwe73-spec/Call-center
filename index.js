//class 1

class Telephone {
    constructor() {
        this.phoneNumbers = new Set();
        this.observers = [];
    }

    addPhoneNumber(phoneNumber) {
      this.phoneNumbers.add(phoneNumber);
    }

    removePhoneNumber(phoneNumber) {
        this.phoneNumbers.delete(phoneNumber);
    }

    dialPhoneNumber(phoneNumber) {
        if (this.phoneNumbers.has(phoneNumber)) {
            this.notifyObservers(phoneNumber);
        } else {
            console.log(`Phone number ${phoneNumber} not found.`);
        }
    }

    addObserver(observer) {
        this.observers.push(observer);
    }

    removeObserver(observer) {
        this.observers = this.observers.filter(obs => obs !== observer);
    }

    notifyObservers(phoneNumber){
        this.observers.forEach(observer => observer.notify(phoneNumber));
    }   
} 

//class 2

class Observer {
    notify(phoneNumber) {
        throw new Error("notify() must be implemented");
    }
}

class Observer1 extends Observer {
    notify(phoneNumber) {
        console.log(phoneNumber);
    }
}

class Observer2 extends Observer {
    notify(phoneNumber) {
        console.log(`Now Dialling ${phoneNumber}`);
    }
}

const telephone = new Telephone();

const observer1 = new Observer1();
const observer2 = new Observer2();

console.log("==== PHONE TASK ====");

telephone.addObserver(observer1);
telephone.addObserver(observer2);

telephone.addPhoneNumber("1234567890");
telephone.addPhoneNumber("2347023232");

console.log(" Dial First Number");
telephone.dialPhoneNumber("1234567890");

console.log(" Dial Second Number ");
telephone.dialPhoneNumber("2347023232");