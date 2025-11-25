import { Request, Response } from "express";
import { CreateUserDto } from "../dtos/user.dtos";
import { UserServices } from "../services/user.services";
import { User } from "../types/user.types";


let userServices= new UserServices();

export class UserController {
  getUser = (req: Request, res: Response) => {
    try{
      let users: User[]= userServices.getUser();
      return res.json(users);
    }catch(e:Error | any){
      return res.status(500).json(e.message ?? "internal server error");
    }
    
  };
  getUserById = (req: Request, res: Response) => {
    const id:string = req.params.id;
    try{
      let user:User = userServices.getUserById(id);
      return res.json(user);
    }catch(e:Error | any){
      return res.status(500).json(e.message ?? "internal server error");
    }
  }

  addUser=(req: Request, res: Response)=>{
    let validation= CreateUserDto.safeParse(req.body);
    if(!validation.success){
      return res.status(500).json(validation.error);
    }
    try{
       let newUser: User= userServices.addUser(req.body);
      return res.status(201).json(newUser);
        }catch(e:Error | any){
      return res.status(500).json(e.message ?? "internal server error");
    }
  }

  updateUser=(req: Request, res: Response)=>{
     let validation= CreateUserDto.safeParse(req.body);
     if(!validation.success){
       return res.status(500).json(validation.error);
     }
     try{
          let _user= userServices.updateUser(req.body)
    return res.status(201).json(_user);
     }catch(e:Error | any){
    return  res.status(500).json(e.message ?? "internal server error");
    }

  }

  deleteUser=(req: Request, res: Response)=>{
    try{
      if(userServices.deleteUser(req.body.id)){
         return res.status(201).json("DELETED USER SUCCESSFULLY");
      }
    }
  catch(e:Error | any){
    return  res.status(500).json(e.message ?? "internal server error");
    }
  }
}
