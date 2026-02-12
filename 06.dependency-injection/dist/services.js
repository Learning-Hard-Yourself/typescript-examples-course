var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from './injectable.js';
let Database = class Database {
    connect() { return "Connected to DB"; }
};
Database = __decorate([
    Injectable()
], Database);
export { Database };
let Logger = class Logger {
    log(msg) { console.log(`[LOG]: ${msg}`); }
};
Logger = __decorate([
    Injectable()
], Logger);
export { Logger };
let UserService = class UserService {
    db;
    logger;
    constructor(db, logger) {
        this.db = db;
        this.logger = logger;
    }
    getUser() {
        this.logger.log("Getting user...");
        return { name: "Alice", dbStatus: this.db.connect() };
    }
};
UserService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [Database, Logger])
], UserService);
export { UserService };
