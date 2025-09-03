

export class BorroingCard {
    userId: string;
    bookId: string;
    isReturned: boolean = false;
    borrowDate: Date;
    
    constructor(userId: string, bookId: string) {
        this.userId = userId;
        this.bookId = bookId;
        this.borrowDate = new Date();
    }
}