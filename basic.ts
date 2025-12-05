function greet(name: string ): string {

    //check laga do 
    if (typeof name !== "string") {
        throw new Error("Name must be a string");
    }
    return `Hello ${name}`;
}

console.log(greet("lakshay"));
// console.log(greet(true ));


// we learn typescript whyy???
// when to learn ts ?? -> learn when js is over with you 



// js falss in ts only // ts is superset of js

// types ajate hai ts me 
// ts me types kaise use karte hai

// js gives us freedom to do anything we want
// ts gives us freedom to do anything we want but in a structured way


// developer tooling - > there are many tools that are developemtn centric what it does sometimes there are bugs but behavioural bugs like something is not giing according to your will
// ts is a tool that helps us to write better js code
// ts is a superset of js
// ts is a statically typed language
// ts is a compiled language
// ts is a typed superset of js that compiles to plain js
// ts is a language that can be used to develop large applications that can be used across platforms and browsers

// ai behaves good with ts 

// ts is an addon to js
// ts is a language that can be used to develop large applications that can be used across platforms and browsers
// it needs a process by which it finally converts to js -> this process is called transpilation


// ts  - > type checkcer hota hai ek mainly 
// consistency in code is acheieved by ts 



// TS CODE ->
//  lexer  ->
//  parser(->ast) ->
//  binder(ast-> binder -> ( bindermakes all this -> symbol table , parent pointer , flow nodes )) ->
//   -> checker(har ek functio har ek code we check data types changed or not ,, short circuit ,, syntax check hota hai mainly ) ->
//   -> emitter(files generatee hoti hai isse or then strip krta hai isse  remove extra things to convert to js ) ->
//  -> JS CODE

// lexer -> tokenize the code// semicolon miss krdia ya and all 
// parser -> parse the code// syntax tree banta hai
// abstract syntax tree banata hai 
// binder -> bind the code
// checker -> check the code
// emitter -> emit the code 

