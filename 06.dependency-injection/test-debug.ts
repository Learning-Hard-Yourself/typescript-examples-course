import 'reflect-metadata';
console.log('Start');
class A { }
console.log('Reflect metadata:', Reflect.getMetadata('design:paramtypes', A));
console.log('End');
