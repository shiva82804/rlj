import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {

    fectchUsersbyId(id: number ) {  
        return { id: id, username: "Shiva"};
    }
}
