//Class And Object
 
// class car {
//     constructor(brand, model) {
//         this.brand = brand;
//         this.model = model;
//     }

//     drive() {
//         console.log(`Driving ${this.brand} ${this.model}`);
//     }
// }

// const myCar = new car("Tesla", "Model S");
// myCar.drive();

//Abs using function
// function a(radius) {
//     return Math.PI * radius * radius;
// }
// console.log(a(5));

//using object
// const ATM = {
//     withdraw(amount) {
//         this.processTransaction(amount);
//         console.log(`Withdrew ${amount} from your account.`);
//     },

//     chechkBalance() {
//         console.log("Your balance is 10,000");
//     },

//     processTransaction(amount) {
//         console.log(`Processing ${amount} transaction...`);
//     }
// };

// ATM.withdraw(2000);
// ATM.chechkBalance();

//using function + object

// function MobilePhone() {
//     let batteryLevel = 100;

//     return {
//         makeCall() {
//             batteryLevel --;
//             console.log(`Making a call. Battery level is now ${batteryLevel}%.`);
//         },

//         checkBattery() {
//             console.log(`Battery Level is ${batteryLevel}%.`);
//         }
//     }
// }

// const myPhone = MobilePhone();
// myPhone.makeCall();
// myPhone.checkBattery();

//using encapsulation and classes

// class BankAccount {
//     #balance;

//     constructor(initialBalance) {
//         this.#balance = initialBalance;
//     }

//     deposit(amount) {
//         this.#balance += amount;
//     }
    
//     getBalance() {
//         return this.#balance;
//     }

// }

// const myAccount = new BankAccount(7000);
// myAccount.deposit(3000);
// console.log(myAccount.getBalance());

//Encapsulation using closures

// function BankAccount(accountNumber, accountHolderName, balance) {
//     let _accountNumber = accountNumber;
//     let _accountHolderName = accountHolderName;
//     let _balance = balance;

//     function showAccountDetails() {
//         console.log(`Account Number: ${_accountNumber}`);
//         console.log(`Account Holder Name: ${_accountHolderName}`);
//         console.log(`Balance: ${_balance}`);
//     }

//     function deposite(amount) {
//         _balance += amount;
//         showAccountDetails();
//     }

//     function withdraw(amount) {
//         if(_balance >= amount) {
//             _balance -= amount;
//             showAccountDetails();
//         } else {
//             console.log("Insufficient balance.");
//         }
//     }

//     return {
//         deposite : deposite,
//         withdraw : withdraw
//     }
// }

// let myAccount = BankAccount("1234567890", "Diya", 7000);
// myAccount.deposite(3000);
// myAccount.withdraw(11000);

//encapsulation using classes 

// class BankAccount {
//     constructor(accountNumber, accountHolderName, balance) {
//         this._accountNumber = accountNumber;
//         this._accountHolderName = accountHolderName;
//         this.balance = balance;
//     }

//     showAccountDetails() {
//         console.log(`Account Number: ${this._accountNumber}`);
//         console.log(`Account Holder Name: ${this._accountHolderName}`);
//         console.log(`Balance: ${this.balance}`);
//     }

//     deposite(amount) {
//         this.balance += amount;
//         this.showAccountDetails();
//     }

//     withdraw(amount) {
//         if(this.balance >= amount) {
//             this.balance -= amount;
//             this.showAccountDetails();
//         } else {
//             console.log("Insufficient balance.");
//         }
//     }
// }

// let myAccount = new BankAccount("1234567890", "Diya", 6000);
// myAccount.deposite(3000);
// myAccount.withdraw(11000);