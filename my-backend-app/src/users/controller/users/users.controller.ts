import { Controller,Get,Post,Req,Res,Body,Param, UsePipes,ValidationPipe,ParseIntPipe} from '@nestjs/common';
import type { Request, Response } from 'express';
import { CreateUserDto } from '../../DTO/CreateUser.dto.js';
import { UsersService } from '../../services/users/users.service.js';


@Controller('users')
export class UsersController {

    constructor(private userService: UsersService) {}  //Inject the userService into the controller

    @Get()
    getUsers() {
        return ([
            { id: 1, username: 'Shiva' },
            { id: 2, username: 'Smith' }
        ]);
    }

    // @Get('posts')
    // getUserPosts() {
    //     return [
    //         { id: 1, title: 'Post 1', userId: 1 },
    //         { id: 2, title: 'Post 2', userId: 1 }
    //     ];
    // }

    @Post('create')
    @UsePipes(new ValidationPipe())
    createUser(@Body() createUserData: CreateUserDto) {
        // Here you can handle the logic to create a new user using the data from createUserData
        // For example, you can save the user to a database or perform any other necessary operations
        console.log(createUserData); // Access the name property from the CreateUserDto
        return { message: 'User created successfully', user: createUserData };
    }   

    @Get(':id')
    getUserById(@Param ('id', ParseIntPipe) id: number) {
        console.log(id); // Access the id parameter from the URL
        return this.userService.fectchUsersbyId(id); // Call the service method to fetch user by ID
    }

}
