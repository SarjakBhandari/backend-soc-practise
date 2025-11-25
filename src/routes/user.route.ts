import { Router } from "express";
import { UserController } from '../controller/user.controller';

const u=new UserController();
const route= Router();
// GET all users - 
route.get('/api/users', u.getUser);

// GET single user - 
route.get('/api/users/:id', u.getUserById);

// POST new user - 
route.post('/api/users', u.addUser);

// PUT update user - 
route.put('/api/users/:id', u.updateUser);

// DELETE user - 
route.delete('/api/users/:id', u.deleteUser);
