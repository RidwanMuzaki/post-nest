import { Injectable } from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UserService {
  get() {
    return { name: 'John Doe', email: 'johndoe@email.com' };
  }

  create(createUserDto: CreateUserDto) {
    return createUserDto;
  }

  update(body: UpdateUserDto, userId: number) {
    return { body: body, userId };
  }

  show(userId: number) {
    return { userId };
  }

  delete(userId: number) {
    return { userId };
  }
}
