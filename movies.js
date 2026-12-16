// ============================================================
// Task B: Movie Ticket Booking System
// Run with:  node movies.js
// Rules:     see TASK.md (no `var`, no mutation of the data below)
// ============================================================

// ---------- DATA (do not edit) ----------
// Each line is one movie. Fields are written as key=value and separated by |
// Show times are separated by commas.
// Messy on purpose: extra spaces, mixed case, one empty value.
const rawMovies = `
title= leo | lang=TAMIL | genre=action | mins=164 | price=190 | rating=4.2 | seats=40 | shows=10:00, 14:00 ,18:30
title=JAILER | lang= tamil | genre=ACTION | mins=168 | price=180 | rating=4.4 | seats=0 | shows=11:00,15:30
title=  inside out | lang=english | genre=animation | mins=96 | price=150 | rating=4.6 | seats=25 | shows=09:30, 13:00, 17:00
title=vikram | lang=Tamil | genre=thriller | mins=174 | price= | rating=4.7 | seats=12 | shows=19:00, 22:30
title=the martian | lang=ENGLISH | genre=sci-fi | mins=141 | price=200 | rating=4.5 | seats=8 | shows=16:00 , 18:30
title=96 | lang=tamil | genre=Romance | mins=158 | price=120 | rating=4.8 | seats=30 | shows=12:00,21:00
title= coco | lang=english | genre=animation | mins=105 | price=150 | rating=4.7 | seats=0 | shows=10:30
title=INTERSTELLAR | lang=english | genre=SCI-FI | mins=169 | price=220 | rating=4.9 | seats=5 | shows=20:00
`;

const customers = {
  C01: { name: "Arun", contact: { email: "arun@example.com", phone: "9876500001" }, walletBalance: 0, membership: "gold" },
  C02: { name: "Priya", contact: null, walletBalance: 300, membership: "basic" },
  C03: { name: "Karthik", contact: { phone: "9876500003" }, membership: "silver" },
  C04: { name: "Divya", contact: { email: "" }, walletBalance: 0, membership: "basic" },
};

// movieId = position of the movie in rawMovies, starting from 1
const bookings = [
  { customerId: "C01", movieId: 1, showTime: "18:30", seats: 2 },
  { customerId: "C02", movieId: 3, showTime: "13:00", seats: 4 },
  { customerId: "C01", movieId: 6, showTime: "21:00", seats: 1 },
];

const originalSnapshot = JSON.stringify({ customers, bookings });

// ---------- Write your code below ----------

// ---- B1----

function parseField(text) {
  const parts = text.split("=");
  return { key: parts[0].trim().toLowerCase(), value: parts[1].trim() };
}

//-------B2--------
function parseMovies(text) {

  const lines = text.split("\n");
  const movies = [];
  let id = 1;
  let lineIndex = 0;

  while (lineIndex < lines.length) {
    const line = lines[lineIndex].trim();
    lineIndex++;
    if (!line) continue;

    const movie = { id };
    const fields = line.split("|");
    for (const field of fields) {
      const { key, value } = parseField(field);

      switch (key) {
        case "title": {
          const lowerTitle = value.toLowerCase();
          movie.title = lowerTitle.slice(0, 1).toUpperCase() + lowerTitle.slice(1);
          break;
        }
        case "lang":
          movie.language = value.toLowerCase();
          break;
        case "genre":
          movie.genre = value.toLowerCase().replace("-", " ");
          break;
        case "mins":
          movie.duration = Number(value);
          break;
        case "price":
          movie.price = value ? Number(value) : 0;
          break;
        case "rating":
          movie.rating = Number(value);
          break;
        case "seats":
          movie.seatsLeft = Number(value);
          break;
        case "shows": {
          const showValues = value.split(",");
          const shows = [];
          for (let showIndex = 0; showIndex < showValues.length; showIndex++) {
            shows.push(showValues[showIndex].trim());
          }
          movie.shows = shows;
          break;
        }
        default:
          break;
      }
    }
    movies.push(movie);
    id++;
  }

  return movies;
}

const movies = parseMovies(rawMovies);
const moviesSnapshot = JSON.stringify(movies);
console.log(`Parsed ${movies.length} movies`);
console.log(movies[4]);

//-------C1------
function getTimeSlot(time) {
  const hour = Number(time.slice(0, 2));
  if (hour < 12) return "Morning";
  else if (hour < 16) return "Afternoon";
  else if (hour < 20) return "Evening";
  else return "Night";
}

function getDayMultiplier(day) {
  switch (day) {
    case "Saturday":
    case "Sunday":
      return 1.2;
    case "Tuesday":
      return 0.8;
    default:
      return 1;
  }
}

function formatPrice(amount, currency = "₹") {
  return amount === 0 ? "Free" : `${currency}${amount}`;
}

function averageRating(...ratings) {
  if (ratings.length === 0) return 0;
  let total = 0;
  for (const rating of ratings) {
    total += rating;
  }
  return Number((total / ratings.length).toFixed(1));
}

console.log(getTimeSlot("10:00"));
console.log(getTimeSlot("14:00"));
console.log(getTimeSlot("18:30"));
console.log(getTimeSlot("22:30"));
console.log(getDayMultiplier("Sunday"));
console.log(getDayMultiplier("Tuesday"));
console.log(getDayMultiplier("Monday"));
console.log(formatPrice(190));
console.log(formatPrice(0));
console.log(formatPrice(12, "$"));
console.log(averageRating(4, 5));
console.log(averageRating(4.2, 4.4, 4.6));
console.log(averageRating());

//----- C2------
function getContact(customerId) {
  return customers[customerId]?.contact?.email ||
    customers[customerId]?.contact?.phone ||
    "No contact";
}

console.log(getContact("C01"));
console.log(getContact("C02"));
console.log(getContact("C03"));
console.log(getContact("C04"));
console.log(getContact("C99"));

//----- C3------
const isEligibleForOffer = (customerId) => !!(customers[customerId] && (customers[customerId]?.membership === "gold" || (customers[customerId]?.walletBalance ?? 0) > 200));

console.log(isEligibleForOffer("C01"));
console.log(isEligibleForOffer("C02"));
console.log(isEligibleForOffer("C03"));
console.log(isEligibleForOffer("C99"));

// -------D1-------
function printShowBoard(list) {
  list.forEach((movie) => {
    console.log(`${movie.title.toUpperCase()} → ${movie.shows.join(", ")}`);
  });
}

// -------D2-------
function getPriceTags(list) {
  return list.map((movie) => `${movie.title}: ${formatPrice(movie.price)}`);
}

// -------D3-------
function getMoviesAt(list, time) {
  return list
    .filter((movie) => movie.shows.includes(time))
    .map((movie) => movie.title);
}

// -------D4-------
function getPosition(list, title) {
  return list.findIndex(
    (movie) => movie.title.toLowerCase() === title.toLowerCase()
  );
}

// -------D5-------
function getFullHouseRevenue(list) {
  return list.reduce(
    (total, movie) => total + movie.price * movie.seatsLeft,
    0
  );
}

// -------D6-------
function getQuickFacts(list) {
  const allHaveShows = list.every((movie) => movie.shows.length > 0);
  const anyFree = list.some((movie) => movie.price === 0);
  return { allHaveShows, anyFree };
}

// -------D7-------
function sortByDuration(list) {
  return [...list].sort((a, b) => a.duration - b.duration);
}

printShowBoard(movies);
console.log(getPriceTags(movies));
console.log(getMoviesAt(movies, "18:30"));
console.log(getPosition(movies, "COCO"));
console.log(getFullHouseRevenue(movies));
console.log(getQuickFacts(movies));
console.log(sortByDuration(movies)[0].title);

//-----E1--------
const leoShows = [...movies[0].shows];
console.log(leoShows.slice(-2));
console.log(leoShows);
leoShows.splice(leoShows.indexOf("14:00"), 1, "15:00");
console.log(leoShows);
console.log(movies[0].shows);

//-----E2--------
function getPriceList(list) {
  return list.reduce((prices, movie) => {
    prices[movie.title] = movie.price;
    return prices;
  }, {});
}

const priceList = getPriceList(movies);
Object.entries(priceList)
  .filter(([, price]) => price < 160)
  .forEach(([title, price]) => console.log(`${title} → ${formatPrice(price)}`));

//-----E3--------
Object.keys(customers).forEach((customerId) => {
  const customer = customers[customerId];
  console.log(`${customerId} → ${customer.name} (${customer.membership})`);
});

const screen = {
  name: "Screen 1",
  capacity: 120,
  describe() {
    return `${this.name} has ${this.capacity} seats`;
  }
};
console.log(screen.describe());

//-----E4--------
const { phone } = customers.C01.contact;
console.log(phone);

function describeBooking({ customerId, showTime, seats = 1 }) {
  return `${customerId} booked ${seats} seats at ${showTime}`;
}
console.log(describeBooking(bookings[0]));

let first = "Leo";
let second = "Coco";
[first, second] = [second, first];
console.log(first, second);

//-----F1--------
function addShow(movieList, movieId, time) {
  const movie = movieList.find((item) => item.id === movieId);
  if (!movie) return { movies: movieList, message: "Movie not found" };
  if (movie.shows.includes(time)) {
    return {
      movies: movieList,
      message: `${movie.title} already has a ${time} show`
    };
  }

  const updatedMovies = movieList.map((item) =>
    item.id === movieId
      ? { ...item, shows: [...item.shows, time] }
      : item
  );
  return {
    movies: updatedMovies,
    message: `Added ${time} show for ${movie.title}`
  };
}

//-----F2--------
function changeSeats(bookingList, movieList, customerId, movieId, newSeats) {
  const bookingIndex = bookingList.findIndex(
    (booking) =>
      booking.customerId === customerId && booking.movieId === movieId
  );
  if (bookingIndex === -1) {
    return { bookings: bookingList, movies: movieList, message: "Booking not found" };
  }
  if (newSeats < 1 || newSeats > 6) {
    return {
      bookings: bookingList,
      movies: movieList,
      message: "You can book 1 to 6 seats"
    };
  }

  const booking = bookingList[bookingIndex];
  const movie = movieList.find((item) => item.id === movieId);
  const difference = newSeats - booking.seats;
  if (difference > movie.seatsLeft) {
    return {
      bookings: bookingList,
      movies: movieList,
      message: "Not enough seats"
    };
  }

  const updatedBookings = bookingList.map((item, index) =>
    index === bookingIndex ? { ...item, seats: newSeats } : item
  );
  const updatedMovies = movieList.map((item) =>
    item.id === movieId
      ? { ...item, seatsLeft: item.seatsLeft - difference }
      : item
  );
  return {
    bookings: updatedBookings,
    movies: updatedMovies,
    message: `${customers[customerId].name} now has ${newSeats} seats for ${movie.title}`
  };
}

//-----F3--------
let state = { movies, bookings, message: "" };

state = { ...state, ...addShow(state.movies, 99, "12:00") };
console.log(state.message);
state = { ...state, ...addShow(state.movies, 1, "14:00") };
console.log(state.message);
state = { ...state, ...addShow(state.movies, 1, "21:45") };
console.log(state.message);

state = { ...state, ...changeSeats(state.bookings, state.movies, "C03", 1, 2) };
console.log(state.message);
state = { ...state, ...changeSeats(state.bookings, state.movies, "C01", 6, 9) };
console.log(state.message);
state = { ...state, ...changeSeats(state.bookings, state.movies, "C02", 3, 6) };
console.log(state.message);

console.log(state.movies[0].shows);
console.log(state.movies[2].seatsLeft);

console.log("Movies unchanged?", JSON.stringify(movies) === moviesSnapshot ? "YES" : "NO");

// ---------- Immutability check (keep at the very end) ----------
const finalSnapshot = JSON.stringify({ customers, bookings });
console.log("Original data unchanged?", originalSnapshot === finalSnapshot ? "✅ YES" : "❌ NO");


