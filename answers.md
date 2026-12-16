## PART A

## A1. 

1. Wrong Code Line: 
for(const i=1; i<=3; i++)

2. Why Wrong: 
Once declared with const, the value cannot be updated that's why it prints 1 and then gives an error that Assignment to constant variable.

3. Fixed Code: 
for(let i=1; i<=3; i++){
    console.log(i);
}

## A2 

1. Wrong Code Line:
if(seatsTyped === 5)

2. Why Wrong: 
=== checks for equality as well as type of data

3. Fixed Code: 
if(seatsTyped === '5'){
    console.log("valid);
}

## A3 

1. Wrong Code Line:
const label = seatsLeft && "Seats available";

2. Why Wrong: 
label will store seatsLeft as we are not specifying that we should print housefull when seats are 0. We should use ternery operator here

3. Fixed Code: 
const label = (seatsLeft) ? "Seats available" : "Housefull";
console.log(label);


## A4

1. Wrong Code Line:
for (const show in shows)

2. Why Wrong: 
we should use for ... of loop here as for ... in will show index not values

3. Fixed Code: 
for (const show of shows) {
  console.log(show);
}


## A5

1. Wrong Code Line:
const greet = (name = "Guest") => `Hello ${name}`;

2. Why Wrong: 
Need to use ?? operator so that if null is there then change name to "Guest".

3. Fixed Code: 
const greet = (name) => `Hello ${name ?? "Guest"}`;
console.log(greet(null));


## A6

1. Wrong Code Line:
console.log(movie.title);

2. Why Wrong: 
Needed to check is it there or not then print but we directly printed it as id === 99 is not present it stored undefined.

3. Fixed Code: 
const movie = movies.find((m) => m.id === 99 );
console.log(movie ? movie.title : "Not Found");

## C2

For C04, `||` is needed because C04's email is `""`, which is an empty string and is falsey. `??` would only replace `null` or `undefined`, so it would still leave `""` as C04's result instead of `"No contact"`. We can also use optional chaining to avoid crashes when the customer or contact is missing.

## E1

Step 3 changed `leoShows` because `splice` mutates the existing array by replacing `"14:00"` with `"15:00"`.
`movies[0].shows` did not change because `leoShows` was created with the spread operator, so it is a separate array from the original.





Created a new branch name called alpha 

created another message for practice
