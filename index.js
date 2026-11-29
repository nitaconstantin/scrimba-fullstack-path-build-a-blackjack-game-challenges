// Exercise 1
// Create a person object that contains three keys: name, age, and county.
// Use yourself as an example to set the values for name, age, and country

// Create a function, logData(), that uses the person object to create a
// string in the following format: 
// "Per is 35 years old and lives in Norway"

// Call the logData() function to verify that it works

let person= {
    name: 'Constantin',
    age: 38,
    country: 'Romania',
    logData: function(){
        let string = this.name + ' is ' + this.age + ' years old and lives in ' + this.country;
        return string 
    },
}
console.log(person.logData());

