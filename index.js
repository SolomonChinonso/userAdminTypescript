"use strict";
const persons = [
    { type: 'user',
        name: 'Iniobong',
        age: 25,
        level: 'Senior Dev' },
    { type: 'admin',
        name: 'Bambi',
        age: 62,
        position: 'Professor' },
    { type: 'user',
        name: 'Kachi',
        age: 73,
        level: 'Fullstack Dev' },
    { type: 'admin',
        name: 'Bruce',
        age: 44,
        position: 'Doctor' },
    { type: 'user',
        name: 'Tappi',
        age: 33,
        level: 'Head Designer' },
    { type: 'admin',
        name: 'Favour',
        age: 25,
        position: 'AI engineer' }
];
function logPerson(person) {
    console.log(` - ${person.name}, ${person.age}, ${person.type === 'admin' ? person.position : person.level}`);
}
function filterPersons(persons, personType, criteria) {
    return persons
        .filter((person) => person.type === personType)
        .filter((person) => {
        let criteriaKeys = Object.keys(criteria);
        return criteriaKeys.every((fieldName) => {
            return person[fieldName] === criteria[fieldName];
        });
    });
}
const usersOfAge25 = filterPersons(persons, 'user', { age: 25 });
const adminsOfAge25 = filterPersons(persons, 'admin', { age: 25 });
console.log('Users of age 25:');
usersOfAge25.forEach(logPerson);
console.log();
console.log('Admins of age 25:');
adminsOfAge25.forEach(logPerson);
