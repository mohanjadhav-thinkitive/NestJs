import { Body, Controller, Delete, Get, Param, Patch, Post, Query, ValidationPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto, UserRole } from './DTO/create-user-dto';
import { UpdateUserDto } from './DTO/update-user-dto';


@Controller('users')
export class UsersController {

    constructor (private readonly userservice:UsersService){}

    @Get()
    findAll( @Query('role' ) role ?: UserRole){
        return this.userservice.findAll(role);
    }

    @Get(':id')
    findOne(@Param ('id') id: string){
        return this.userservice.findone(id)
    }

    @Post()
    create (@Body (ValidationPipe) createuser:CreateUserDto){
        return this.userservice.create(createuser)
    }


    @Patch(':id')
    update(@Param ('id') id: string, @Body (ValidationPipe) userupdate: UpdateUserDto){
        return this.userservice.update(id, userupdate)
    }

    @Delete(':id')
    remove(@Param ('id') id: string){
         return this.userservice.delete(id)
    }


}
