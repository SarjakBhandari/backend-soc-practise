import { IUserInterface, UserRepository } from "../repository/user.repository";
import { User } from "../types/user.types";

let userRepository: IUserInterface= new UserRepository();

export class UserServices{
    getUser=():User[]=>{
       return userRepository.getUser()
    }
    getUserById=(id:string):User=>{
        let user= userRepository.getUserById(id);
        if (!user) {
      throw new Error("User Not Found");
    }
    return user;
    }
    getUserByEmail=(email:string):User=>{
        let user= userRepository.getUserByEmail(email);
                if (!user) {
      throw new Error("User Not Found");
    }
    return user;
    }
    getUserByUsername=(username:string):User=>{
        let user= userRepository.getUserByUsername(username);
                if (!user) {
      throw new Error("User Not Found");
    }
    return user;
  }
    deleteUser=(id:string):boolean|undefined=>{
      return (userRepository.deleteUser(id))
    }
    updateUser=(user:User):User=>{
      const { id, username, email } = user
      if(!this.getUserById(id)|| 
      !this.getUserByEmail(email)||
      !this.getUserByUsername(username)
      ){
        throw new Error("User Not Founr");
      }
      let user_= userRepository.updateUser(user);
      return user_;
    }
    addUser=(user:User)=>{
       const { id, username, email } = user
      if(this.getUserById(id)|| 
      this.getUserByEmail(email)||
      this.getUserByUsername(username)
      ){
        throw new Error("User already exists");
      }
      let user_= userRepository.addUser(user);
      return user_;
    }

    }
