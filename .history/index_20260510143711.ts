interface User { 

     type: 'user'; 

     name: string; 

     age: number; 

     level: string; 

 } 

 

 interface Admin { 

     type: 'admin'; 

     name: string; 

     age: number; 

     position: string; 

 } 

 

  type Person = User | Admin; 

 

  const persons: Person[] = [ 

     { type: 'user', 
        name: 'Iniobong', 
        age: 55, 
        level: 'Senior Dev' }, 

     { type: 'admin', 
        name: 'Bambi', 
        age: 62, 
        position: 'Professor' }, 

     { type: 'user', 
        name: 'Kachi', 
        age: 93, 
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
        age: 23, 
        position: 'AI engineer' } 

 ]; 

 

 export function logPerson(person: Person) { 

     console.log( 

         ` - ${person.name}, ${person.age}, ${person.type === 'admin' ? person.position : person.level}` 

     ); 

 } 

 

 export function filterPersons(persons: Person[], personType: string, criteria:  unknown): unknown[] { 

     return persons 

         .filter((person) => person.type === personType) 

         .filter((person) => { 

             let criteriaKeys = Object.keys(criteria) as (keyof Person)[]; 

             return criteriaKeys.every((fieldName) => { 

                 return person[fieldName] === criteria[fieldName]; 

             }); 

         }); 

 } 

 

 export const usersOfAge23 = filterPersons(persons, 'user', { age: 23 }); 

 export const adminsOfAge23 = filterPersons(persons, 'admin', { age: 23 }); 

 

 console.log('Users of age 23:'); 

 usersOfAge23.forEach(logPerson); 

 

 console.log(); 

 

 console.log('Admins of age 23:'); 

 adminsOfAge23.forEach(logPerson); 