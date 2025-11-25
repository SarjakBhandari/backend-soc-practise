import { User } from "../types/user.types";

export const users: any[] = [
  { id: "user1", username: 'john_doe', email: 'john@example.com', name: 'John Doe', age: 30 },
  { id: "user2", username: 'jane_smith', email: 'jane@example.com', name: 'Jane Smith', age: 25 },
];

export interface IUserInterface{
  getUser():User[]
  getUserById(id:string):User
  getUserByEmail(id:string):User
  getUserByUsername(id:string):User
  addUser(user:User):User
  deleteUser(id:string): boolean | undefined
  updateUser(user:User):User
}

export class UserRepository implements IUserInterface{
  addUser(newUser: User): User {   
      users.push(newUser)
      return newUser;
    }    

  getUserByEmail(email: String): User {
    const existingUserByEmail = users.find(u => u.email === email);
    return existingUserByEmail;
  }
  getUserByUsername(username: String): User {
  const existingUserByUsername = users.find(u => u.username === username);
  return existingUserByUsername;
  }
  getUser(): User[] {
    return users;
  }
  getUserById(id: string): User {
    const user = users.find((u) => u.id === id);
    return user;
  }
  deleteUser(id: string): boolean | undefined {
   const userIndex = users.findIndex(u => u.id === id);
   users.splice(userIndex, 1);
   return true;
  }
  updateUser(user: User): User {
  const { id } = user;
  const userIndex = users.findIndex(u => u.id === id);
  users[userIndex]=user;
  return user;
  }
  
}