class BankAccount {
    // Private balance variable accessible only within this class
    private balance: number;

    constructor(initialBalance: number) {
        this.balance = initialBalance;
    }

    // Method to deposit money
    public deposit(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
            console.log(`Successfully deposited: PKR ${amount}`);
        } else {
            console.log("Invalid deposit amount.");
        }
    }

    // Method to withdraw money with safeguards
    public withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Invalid withdrawal amount.");
        } else if (amount > this.balance) {
            console.log(`Transaction Declined: Insufficient funds. Cannot withdraw PKR ${amount}.`);
        } else {
            this.balance -= amount;
            console.log(`Successfully withdrew: PKR ${amount}`);
        }
    }

    // Method to check balance
    public checkBalance(): void {
        console.log(`Current Balance: PKR ${this.balance}`);
    }
}

// Demo running operations
const myAccount = new BankAccount(5000);
console.log("--- Banking Actions ---");
myAccount.checkBalance();
myAccount.deposit(2500);
myAccount.checkBalance();
myAccount.withdraw(9000); // Should fail due to insufficient funds
myAccount.withdraw(3000); // Should succeed
myAccount.checkBalance();