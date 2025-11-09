export type Book = 'Player\'s Hand Book';

export interface Monster {
    name: string;
    book: Book;
    pageNumber: number;
}

export interface Encounter {
    monster: Monster;
    amount: number;
}