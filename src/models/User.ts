
export class User {
    _id: string = Math.random().toString(36).substring(2, 9);
    user: string;
    email: string;
    isActive: boolean = true;
    borowedBooks: string[] = [];

    constructor(user: string, email: string) {
        this.user = user;
        this.email = email;
    }
}