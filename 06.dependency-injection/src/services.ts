import { Injectable } from './injectable.js';

@Injectable()
export class Database {
  connect() { return "Connected to DB"; }
}

@Injectable()
export class Logger {
  log(msg: string) { console.log(`[LOG]: ${msg}`); }
}

@Injectable()
export class UserService {
  constructor(private db: Database, private logger: Logger) {}

  getUser() {
    this.logger.log("Getting user...");
    return { name: "Alice", dbStatus: this.db.connect() };
  }
}
