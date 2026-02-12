export class Container {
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
