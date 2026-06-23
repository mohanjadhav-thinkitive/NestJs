import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from './DTO/create-user-dto';
import { UpdateUserDto } from './DTO/update-user-dto';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
    ) { }

    async findone(id: string) {
        const user = await this.userModel.findById(id).exec();
        if (!user) throw new NotFoundException('user not found');
        return user;
    }

    async create(createuser: CreateUserDto) {
        if (createuser.role != 'Admin') {
            return this.userModel.find({ createuser: createuser.role }).exec();
        }
        const newUser = new this.userModel(createuser);
        return await newUser.save();
    }

    async update(id: string, updateUser: UpdateUserDto) {
        const user = await this.userModel
            .findByIdAndUpdate(id, updateUser, { new: true })
            .exec();
        if (!user) throw new NotFoundException('user not found');
        return user;
    }

    async delete(id: string) {
        const removeuser = await this.userModel.findByIdAndDelete(id).exec();
        if (!removeuser) throw new NotFoundException('user not found');
        return await removeuser;
    }
}
