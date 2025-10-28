export interface Author {
  id: number;
  name: string;
  bio?: string;
  birthDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export const authors: Author[] = [
  {
    id: 1,
    name: "J.K. Rowling",
    bio: "British author best known for the Harry Potter series",
    birthDate: new Date("1965-07-31"),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 2,
    name: "George Orwell",
    bio: "English novelist and essayist",
    birthDate: new Date("1903-06-25"),
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

let nextAuthorId = 3;

export const getNextAuthorId = (): number => nextAuthorId++;