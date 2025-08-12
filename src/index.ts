import { Car } from './classes/Car';

const myCar = new Car('Toyota', 'Camry', 2023);
console.log(`Created car: ${myCar.year} ${myCar.make} ${myCar.model}`);
myCar.start();