

export class Book {
    _id: string = Math.random().toString(36).substring(2, 9);
    title: string;
    outhor: string;
    copies: number;
    currentlyBorrowed:string[] = [];

    constructor(title: string, outhor: string, copies: number) {
        this.title = title;
        this.outhor = outhor;
        this.copies = copies;
    }
}