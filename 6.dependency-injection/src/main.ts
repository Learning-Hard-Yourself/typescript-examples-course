import "reflect-metadata";

function Injectable(): ClassDecorator {
  return (target: any) => {
  };
}

class Container {
  private static instances = new Map<any, any>();

  static resolve<T extends new (...args: any[]) => any>(
    target: T
  ): InstanceType<T> {
    if (this.instances.has(target)) {
      return this.instances.get(target);
    }

    const tokens: ConstructorParameters<T> =
      Reflect.getMetadata('design:paramtypes', target) || [];

    const injections = tokens.map((token: any) => Container.resolve(token));

    const instance = new target(...injections);

    this.instances.set(target, instance);

    return instance;
  }
}

@Injectable()
class Database {
  connect() { return "Connected to DB"; }
}

@Injectable()
class Logger {
  log(msg: string) { console.log(`[LOG]: ${msg}`); }
}

@Injectable()
class UserService {
  constructor(private db: Database, private logger: Logger) {}

  getUser() {
    this.logger.log("Getting user...");
    return { name: "Alice", dbStatus: this.db.connect() };
  }
}

const userService = Container.resolve(UserService);
console.log(userService.getUser());
