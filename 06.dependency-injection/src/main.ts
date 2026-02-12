import "reflect-metadata";
import { Container } from './container.js';
import { UserService } from './services.js';

const userService = Container.resolve(UserService);
console.log(userService.getUser());
