# 🧪 Task B: Movie Ticket Booking System

**Covers:** All of Week 1, topics 1–14
**Time:** 2 hours
**Mode:** 💻 Fully offline. Run with **Node.js** in the VS Code terminal.

---

## 📖 Read this first

In this task you will **write a JavaScript program**, step by step, inside **one file: `movies.js`**.
Your program will read messy movie data, apply theatre rules, and update shows and bookings.

- `movies.js`: the starter file. The **data** (movies, customers, bookings) is already at the top. **Don't edit the data.** Write your code below the line `// Write your code below`.
- `answers.md`: you create this, for the questions marked 📝.

**Run your program:**
```bash
node movies.js
```

**Symbols**

| Symbol | Meaning |
|---|---|
| ✍️ | **Write a function** with exactly this name. It must **`return`** the result |
| ▶️ | **Call it and print** the result with `console.log` |
| 📝 | **Answer in `answers.md`** |
| ✅ | **Expected** output |

**Example of how to answer:**
> ✍️ Write a function `double(num)` that returns the number × 2. ▶️ Call it with `5`. ✅ `10`

```js
// double
const double = (num) => num * 2;
console.log(double(5)); // 10
```

---

## 📏 Rules

- ❌ Don't use `var`. Use `const`, and `let` only when the value changes.
- ❌ Don't change the original `customers`, `bookings` or `movies`. Create **new** arrays and objects instead.
- 🔁 **Parts B and C:** use **loops** only (`for`, `for...of`, `while`). Don't use `map`, `filter`, `forEach`, `reduce` or `find`.
- ⚡ **Parts D to F:** use **array methods** only. Don't use `for` or `while` loops.
- ✅ The last printed line must be `Original data unchanged? ✅ YES` (it's already in the starter file, so keep it at the bottom).

---

## ⏱ Time split

| Part | What you do | Time |
|---|---|---|
| A | Find and fix 6 bugs | 15 min |
| B | Read the raw data (2 questions) | 20 min |
| C | Functions and rules | 25 min |
| D | Array methods | 20 min |
| E | `slice`/`splice`, objects, destructuring | 15 min |
| F | Update shows and bookings | 25 min |

---

## Part A: Bug hunt (15 min) 📝 in `answers.md`

Each code block has a bug. The comment says what was **expected** and what **happened**.
📝 For each one, write: **1. the wrong line**, **2. why it's wrong** (name the concept), **3. the fixed code**.

```js
// A1: Should print 1, 2, 3, but prints 1 and then crashes with "Assignment to constant variable".
for (const i = 1; i <= 3; i++) {
  console.log(i);
}
```

```js
// A2: The user typed 5 seats, but "Valid" is never printed.
const seatsTyped = "5";   // values from a form are always strings
if (seatsTyped === 5) {
  console.log("Valid");
}
```

```js
// A3: Should print "Housefull" when there are 0 seats, but prints 0.
const seatsLeft = 0;
const label = seatsLeft && "Seats available";
console.log(label);
```

```js
// A4: Should print the show times, but prints 0, 1, 2.
const shows = ["10:00", "14:00", "18:30"];
for (const show in shows) {
  console.log(show);
}
```

```js
// A5: Should print "Hello Guest", but prints "Hello null".
const greet = (name = "Guest") => `Hello ${name}`;
console.log(greet(null));
```

```js
// A6: Should print "Not found", but crashes with "Cannot read properties of undefined".
const movies = [{ id: 1, title: "Leo" }];
const movie = movies.find((m) => m.id === 99);
console.log(movie.title);
```

---

## Part B: Read the raw data (20 min) 🔁 loops only

`rawMovies` in `movies.js` is a string. Each line is one movie, and each field is written as `key=value`, separated by `|`:

```
title= leo | lang=TAMIL | genre=action | mins=164 | price=190 | rating=4.2 | seats=40 | shows=10:00, 14:00 ,18:30
```

It's **messy on purpose**: extra spaces, mixed CAPITALS, and one empty value.

> 💡 **The idea:** messy text → your code → clean objects
> ```
> "title= leo | lang=TAMIL | ... | shows=10:00, 14:00 ,18:30"
>                         ⬇️
> { id: 1, title: "Leo", language: "tamil", genre: "action", duration: 164, price: 190, rating: 4.2, seatsLeft: 40, shows: ["10:00", "14:00", "18:30"] }
> ```

### B1. Read one field
✍️ Write `parseField(text)`. It **returns an object** `{ key, value }`:
- split the text at `=`
- `trim` both sides
- make the `key` **lowercase**

**Use:** `split`, `trim`, `toLowerCase`

> 💡 **Simple examples:**
> | Input | Output |
> |---|---|
> | `"lang=TAMIL"` | `{ key: "lang", value: "TAMIL" }` |
> | `"  title = inside out "` | `{ key: "title", value: "inside out" }` |
> | `"price= "` | `{ key: "price", value: "" }` |

### B2. Convert text into movie objects
✍️ Write `parseMovies(text)`. It **returns an array of movie objects** (like the example above).

**Steps:**
1. `split("\n")` to get lines, and **skip empty lines**. Go through the lines with a **`while`** loop and give each movie an `id` (1, 2, 3…).
2. `split("|")` each line into fields, and go through the fields with **`for...of`**.
3. Call your `parseField` on each field, then use a **`switch` on the key** to fill the object:

| Key in data | Property to set | How |
|---|---|---|
| `title` | `title` | All lowercase, then **only the first letter** in capitals (use `slice`): `"inside out"` → `"Inside out"` |
| `lang` | `language` | lowercase |
| `genre` | `genre` | lowercase, with `-` replaced by a space using `replace`: `"SCI-FI"` → `"sci fi"` |
| `mins` | `duration` | number |
| `price` | `price` | number (empty → `0`) |
| `rating` | `rating` | number |
| `seats` | `seatsLeft` | number |
| `shows` | `shows` | an array: `split(",")`, then `trim` each time with a **`for`** loop |

> 💡 **Simple example:**
> ```js
> parseMovies(`
> title= coco | lang=ENGLISH | genre=animation | mins=105 | price=150 | rating=4.7 | seats=0 | shows=10:30
> `);
> // [ { id: 1, title: "Coco", language: "english", genre: "animation", duration: 105,
> //     price: 150, rating: 4.7, seatsLeft: 0, shows: ["10:30"] } ]
> ```
> 💡 **Hints:** `"10:00, 14:00".split(",")` → `["10:00", " 14:00"]` (note the space, so trim it); `Number("")` → `0`

▶️ **Then add these lines:**
```js
const movies = parseMovies(rawMovies);
const moviesSnapshot = JSON.stringify(movies);
console.log(`Parsed ${movies.length} movies`);
console.log(movies[4]);
```
✅ `Parsed 8 movies`, and `movies[4]` is **The martian** with `genre: "sci fi"` and `shows: ["16:00", "18:30"]`

---

## Part C: Functions and rules (25 min) 🔁 loops only

### C1. Write these 4 functions
✍️ Write each one, then ▶️ call it with the test values and print the results.

| ✍️ Function | Returns | Must use | ▶️ Test with | ✅ Expected |
|---|---|---|---|---|
| `getTimeSlot(time)` | Hour < 12 → `"Morning"`; < 16 → `"Afternoon"`; < 20 → `"Evening"`; else `"Night"` | `slice` + `Number` + `if / else if / else` | `"10:00"`, `"14:00"`, `"18:30"`, `"22:30"` | `Morning`, `Afternoon`, `Evening`, `Night` |
| `getDayMultiplier(day)` | `"Saturday"` **or** `"Sunday"` → `1.2`; `"Tuesday"` → `0.8`; any other day → `1` | `switch` with **two `case`s sharing one result** + `default` | `"Sunday"`, `"Tuesday"`, `"Monday"` | `1.2`, `0.8`, `1` |
| `formatPrice(amount, currency = "₹")` | `"Free"` if the amount is 0, else the currency + amount | default parameter + ternary + template literal | `(190)`, `(0)`, `(12, "$")` | `₹190`, `Free`, `$12` |
| `averageRating(...ratings)` | The average, rounded to 1 decimal place. `0` if no ratings | rest parameter + `for...of` | `(4, 5)`, `(4.2, 4.4, 4.6)`, `()` | `4.5`, `4.4`, `0` |

> 💡 **Hints:** `"18:30".slice(0, 2)` → `"18"`. To round: `Number((4.3999).toFixed(1))` → `4.4`

### C2. Best way to contact
✍️ Write `getContact(customerId)`. It **returns** the customer's **email**; if there's no email, their **phone**; if there's neither, `"No contact"`.
It **must not crash** for `C02` (`contact: null`) or `C99` (doesn't exist). **Don't use `if`.**

▶️ Test with `"C01"`, `"C02"`, `"C03"`, `"C04"`, `"C99"`.
✅ `arun@example.com`, `No contact`, `9876500003`, `No contact`, `No contact`

📝 In `answers.md`: `C04`'s email is `""`. Did you need `??` or `||` to make C04 return `"No contact"`? Why?

### C3. Offer check
✍️ Write `isEligibleForOffer(customerId)`. It **returns `true`** if the customer exists **and** (they are a `"gold"` member **or** their `walletBalance` is more than 200). A missing wallet counts as `0`.
Write it in **one line** using `&&`, `||`, `?.` and `??`.

▶️ Test with `"C01"`, `"C02"`, `"C03"`, `"C99"`. ✅ `true`, `true`, `false`, `false`

---

## Part D: Array methods (20 min) ⚡ no loops

✍️ Write each function, then ▶️ call it with `movies` and print the result.

| # | ✍️ Function | Returns | Must use | ✅ Expected |
|---|---|---|---|---|
| D1 | `printShowBoard(list)` | Prints one line per movie: `LEO → 10:00, 14:00, 18:30` | `forEach` + `toUpperCase` + `join` | 8 lines |
| D2 | `getPriceTags(list)` | An array of strings like `"Leo: ₹190"` (use your `formatPrice`) | `map` | 8 strings, Vikram shows `Free` |
| D3 | `getMoviesAt(list, time)` | Titles of movies that have this show time (test with `"18:30"`) | `filter` + `includes` + `map` | `["Leo", "The martian"]` |
| D4 | `getPosition(list, title)` | The index of the movie, **ignoring capitals** (test with `"COCO"`) | `findIndex` + `toLowerCase` | `6` |
| D5 | `getFullHouseRevenue(list)` | The total of `price × seatsLeft` for all movies | `reduce` | `17650` |
| D6 | `getQuickFacts(list)` | `{ allHaveShows, anyFree }`. Does every movie have at least 1 show? Is any movie's price 0? | `every` + `some` | `{ allHaveShows: true, anyFree: true }` |
| D7 | `sortByDuration(list)` | A **new** array, shortest movie first. `movies` stays unchanged | `[...list]` + `sort` | first: Inside out |

---

## Part E: `slice`/`splice`, objects, destructuring (15 min) ⚡ no loops

### E1. `slice` vs `splice` on show times
✍️ Do these steps:
1. Make a copy: `const leoShows = [...movies[0].shows];`
2. Use **`slice`** to get the **last 2** shows of `leoShows`. ▶️ Print them, then print `leoShows`.
3. Use **`splice`** to **replace** `"14:00"` with `"15:00"` in `leoShows`. ▶️ Print `leoShows`.
4. ▶️ Print `movies[0].shows`.

✅ Step 2: `["14:00", "18:30"]`, with `leoShows` unchanged. Step 3: `["10:00", "15:00", "18:30"]`. Step 4: still `["10:00", "14:00", "18:30"]`

📝 In `answers.md`: which step changed `leoShows`, and why? Why did `movies[0].shows` **not** change?

### E2. Price list object
✍️ Write `getPriceList(list)` using **`reduce`**. It **returns** an object where each key is a title and each value is a price:
✅ `{ Leo: 190, Jailer: 180, "Inside out": 150, ... }`

▶️ Then use **`Object.entries`** + `filter` to print only the movies **under ₹160**, one per line: `Coco → ₹150`. ✅ 4 lines

### E3. Customer list
▶️ Use **`Object.keys`** on `customers` to print one line per customer: `C01 → Arun (gold)`.

✍️ Then create an object `screen` with `name: "Screen 1"`, `capacity: 120`, and a **method** `describe()` that **returns** `"Screen 1 has 120 seats"` (use `this`). ▶️ Print `screen.describe()`.

### E4. Destructuring
✍️ Write each, then ▶️ print the result:
1. **Nested:** get `phone` from `customers.C01.contact` in one line.
2. **In a parameter:** write `describeBooking({ customerId, showTime, seats = 1 })`. It returns `"C01 booked 2 seats at 18:30"`. Call it with `bookings[0]`.
3. **Swap:** `let first = "Leo"; let second = "Coco";` Swap them in **one line** using array destructuring.

---

## Part F: Update shows and bookings (25 min) ⚡ no loops, no mutation

### F1. Add a show
✍️ Write `addShow(movieList, movieId, time)`. It **returns** `{ movies, message }`.

**If it fails**, return the **same** `movieList`, with a message:
- movie not found (use `find`) → `"❌ Movie not found"`
- the time is already in its `shows` (use `includes`) → `"❌ Leo already has a 14:00 show"`

**If it succeeds:**
- `movies` → a **new** array where only that movie gets the new time added at the end of `shows`
- **Use `map` + nested spread:** `{ ...movie, shows: [...movie.shows, time] }`
- `message` → `"✅ Added 21:45 show for Leo"`

### F2. Change the seats in a booking
✍️ Write `changeSeats(bookingList, movieList, customerId, movieId, newSeats)`. It **returns** `{ bookings, movies, message }`.

**If it fails**, return the **same** lists, with a message:
- booking not found (use `findIndex`; it gives `-1`) → `"❌ Booking not found"`
- `newSeats` is not between 1 and 6 → `"❌ You can book 1 to 6 seats"`
- the extra seats needed are more than the movie's `seatsLeft` → `"❌ Not enough seats"`

**If it succeeds:**
- `bookings` → a **new** array where that booking has `seats: newSeats` (`map` + spread)
- `movies` → a **new** array where that movie's `seatsLeft` goes down by the difference (`newSeats − oldSeats`) (`map` + spread)
- `message` → `"✅ Priya now has 6 seats for Inside out"`

### F3. Run this exact sequence
▶️ After **each** step, print `state.message`.

```js
let state = { movies, bookings, message: "" };

state = { ...state, ...addShow(state.movies, 99, "12:00") };    // ❌ movie not found
state = { ...state, ...addShow(state.movies, 1, "14:00") };     // ❌ already has 14:00
state = { ...state, ...addShow(state.movies, 1, "21:45") };     // ✅ Leo now has 4 shows

state = { ...state, ...changeSeats(state.bookings, state.movies, "C03", 1, 2) };   // ❌ booking not found
state = { ...state, ...changeSeats(state.bookings, state.movies, "C01", 6, 9) };   // ❌ 1 to 6 seats only
state = { ...state, ...changeSeats(state.bookings, state.movies, "C02", 3, 6) };   // ✅ Inside out seatsLeft: 25 → 23
```

▶️ At the end, print `state.movies[0].shows` and `state.movies[2].seatsLeft`. ✅ 4 shows, and `23`

▶️ Add this line just above the final check:
```js
console.log("Movies unchanged?", JSON.stringify(movies) === moviesSnapshot ? "✅ YES" : "❌ NO");
```

---

## ✅ Self-check before you submit

- [ ] `node movies.js` runs with **no errors**
- [ ] Both checks print `✅ YES`
- [ ] No `var` and no `==` anywhere
- [ ] Parts B–C use loops only, and Parts D–F use array methods only
- [ ] `answers.md` has Part A, C2 and E1

**Submit:** your folder with `movies.js` + `answers.md`.

---

## ✅ Marking scheme (100 marks)

| Area | Marks |
|---|---|
| A: Bug hunt | 12 |
| B: Read the data | 15 |
| C: Functions and rules | 20 |
| D: Array methods | 18 |
| E: `slice`/`splice`, objects, destructuring | 15 |
| F: Update shows and bookings + checks pass | 20 |
