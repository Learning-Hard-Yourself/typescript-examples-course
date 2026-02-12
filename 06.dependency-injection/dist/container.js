export class Container {
    static instances = new Map();
    static resolve(target) {
        if (this.instances.has(target)) {
            return this.instances.get(target);
        }
        const tokens = Reflect.getMetadata('design:paramtypes', target) || [];
        const injections = tokens.map((token) => Container.resolve(token));
        const instance = new target(...injections);
        this.instances.set(target, instance);
        return instance;
    }
}
