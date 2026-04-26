class LibraryItem{
    public readonly id:string;
    public title: string
    private isBorrowed: boolean = false;
    protected category: string;
    private static totalBorrowedOperations: number = 0;

    constructor(id: string, title: string, category: string){
        this.id = id;
        this.title = title;
        this.category = category;
    }

    static getTotalBorrowedOperations(): number{
        return LibraryItem.totalBorrowedOperations;
    }

    public borrow(): void{
        if(this.isBorrowed){
            throw new Error(`Sorry, ${this.title} is already borrowed.`);
        } else {
            this.isBorrowed = true;
            LibraryItem.totalBorrowedOperations++;
            console.log(`${this.label()} is borrowed`);
        }
    }
    public returnBack(): void{
        if(!this.isBorrowed){
            throw new Error(`${this.title} was not borrowed.`);
        } else {
            this.isBorrowed = false;
            console.log(`${this.label()} is returned`);
        }
        LibraryItem.totalBorrowedOperations--;
    }

    protected label(): string{
        return `[${this.category}] ${this.title} (#${this.id})`;

    }
}

class Book extends LibraryItem{
    private author: string;

    constructor(id: string, title: string, author: string){
        super(id, title, "Book");
        this.author = author;
    }
    public override borrow(): void {
        super.borrow();
        console.log(`Enjoy reading "${this.title}" by ${this.author}!`);
    }
}

class DVD extends LibraryItem{
    public readonly maxDays: number;

    constructor(id: string, title: string, maxDays: number){
        super(id, title, "DVD");
        this.maxDays = maxDays;
    }
    public override borrow(): void {
        super.borrow();
        console.log(`Enjoy watching "${this.title}"! You can keep it for up to ${this.maxDays} days.`);
    }

    public printLabel(): void{
        console.log("Label:", this.label());
    }
}

function borrowItem(item: LibraryItem){
    item.borrow();
}

const myBook = new Book("B001", "The Great Gatsby", "F. Scott Fitzgerald");
const myDVD = new DVD("D001", "Inception", 7);

borrowItem(myBook);
borrowItem(myDVD);

console.log(`Total borrow operations: ${LibraryItem.getTotalBorrowedOperations()}`);

myBook.returnBack();
//myDVD.returnBack();

console.log(`Total borrow operations after returns: ${LibraryItem.getTotalBorrowedOperations()}`);
