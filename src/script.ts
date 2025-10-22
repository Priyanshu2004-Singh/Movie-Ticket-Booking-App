// Interfaces
interface IBookable {
  bookSeat(count: number): Booking | null;
  // calculate price given a movie and count of seats
  calculatePrice(movie: Movie, count: number): number;
}

interface ICancelable {
  cancelBooking(booking: Booking): boolean;
}

// Seat classes
class Seat {
  number: number;
  booked: boolean;
  constructor(number: number) {
    this.number = number;
    this.booked = false;
  }
  getPrice(): number {
    return 0;
  }
}

class RegularSeat extends Seat {
  getPrice(): number {
    return 300;
  }
}

class VIPSeat extends Seat {
  getPrice(): number {
    return 500;
  }
}

// Movie
class Movie {
  title: string;
  duration: number; // minutes
  price: number; // base price — unused as seats define price
  seats: Seat[];

  constructor(title: string, duration: number, price: number, seats: Seat[]) {
    this.title = title;
    this.duration = duration;
    this.price = price;
    this.seats = seats;
  }

  availableSeats(): number {
    return this.seats.filter((s) => !s.booked).length;
  }
}

// Theater
class Theater {
  name: string;
  location: string;
  movies: Movie[];

  constructor(name: string, location: string, movies: Movie[] = []) {
    this.name = name;
    this.location = location;
    this.movies = movies;
  }
}

// User
class User {
  name: string;
  email: string;
  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }
}

// Booking
class Booking {
  user: User;
  movie: Movie;
  seats: Seat[];
  totalPrice: number;

  constructor(user: User, movie: Movie, seats: Seat[]) {
    this.user = user;
    this.movie = movie;
    this.seats = seats;
    this.totalPrice = seats.reduce((s, seat) => s + seat.getPrice(), 0);
  }
}

// Booking system implementing interfaces
class BookingSystem implements IBookable, ICancelable {
  theaters: Theater[];
  bookings: Booking[] = [];

  constructor(theaters: Theater[]) {
    this.theaters = theaters;
  }

  findMovieByTitle(title: string): Movie | undefined {
    for (const t of this.theaters) {
      for (const m of t.movies) {
        if (m.title === title) return m;
      }
    }
    return undefined;
  }

  bookSeat(count: number): Booking | null {
    return null;
  }

  calculatePrice(movie: Movie, count: number): number {
    // naive pick of cheapest available seats
    const available = movie.seats.filter((s) => !s.booked).sort((a, b) => a.getPrice() - b.getPrice());
    const pick = available.slice(0, count);
    return pick.reduce((s, seat) => s + seat.getPrice(), 0);
  }

  cancelBooking(booking: Booking): boolean {
    const idx = this.bookings.indexOf(booking);
    if (idx === -1) return false;
    // mark seats available
    booking.seats.forEach((s) => (s.booked = false));
    this.bookings.splice(idx, 1);
    return true;
  }

  createBooking(user: User, movie: Movie, count: number): Booking | null {
    const available = movie.seats.filter((s) => !s.booked);
    if (available.length < count) return null;
    const seatsToBook = available.slice(0, count);
    seatsToBook.forEach((s) => (s.booked = true));
    const booking = new Booking(user, movie, seatsToBook);
    this.bookings.push(booking);
    return booking;
  }
}

// --- Sample data ---
function buildSampleTheaters(): Theater[] {
  const movie1Seats: Seat[] = [];
  for (let i = 1; i <= 30; i++) {
    movie1Seats.push(i % 7 === 0 ? new VIPSeat(i) : new RegularSeat(i));
  }

  const movie2Seats: Seat[] = [];
  for (let i = 1; i <= 20; i++) {
    movie2Seats.push(i % 5 === 0 ? new VIPSeat(i) : new RegularSeat(i));
  }

  const m1 = new Movie('Avengers: Endgame', 181, 300, movie1Seats);
  const m2 = new Movie('Interstellar', 169, 300, movie2Seats);
  const t1 = new Theater('Cineplex 1', 'Downtown', [m1, m2]);

  const m3Seats: Seat[] = [];
  for (let i = 1; i <= 25; i++) m3Seats.push(i % 6 === 0 ? new VIPSeat(i) : new RegularSeat(i));
  const m3 = new Movie('Jurassic Park', 127, 250, m3Seats);
  const t2 = new Theater('Majestic', 'Uptown', [m3]);

  return [t1, t2];
}

// --- DOM & wiring ---
const theaters = buildSampleTheaters();
const system = new BookingSystem(theaters);

const theaterSelect = document.getElementById('theaterSelect') as HTMLSelectElement;
const movieSelect = document.getElementById('movieSelect') as HTMLSelectElement;
const seatCountInput = document.getElementById('seatCount') as HTMLInputElement;
const bookBtn = document.getElementById('bookBtn') as HTMLButtonElement;
const cancelBtn = document.getElementById('cancelBtn') as HTMLButtonElement;
const moviesGrid = document.getElementById('moviesGrid') as HTMLDivElement;
const resultDiv = document.getElementById('result') as HTMLDivElement;
const selectedListDiv = document.getElementById('selectedList') as HTMLDivElement;
const userNameInput = document.getElementById('userName') as HTMLInputElement;
const userEmailInput = document.getElementById('userEmail') as HTMLInputElement;

let selectedSeats: Seat[] = [];
let lastBooking: Booking | null = null;

function renderTheaterOptions() {
  theaterSelect.innerHTML = '';
  theaters.forEach((t, idx) => {
    const opt = document.createElement('option');
    opt.value = String(idx);
    opt.textContent = `${t.name} — ${t.location}`;
    theaterSelect.appendChild(opt);
  });
}

function renderMovieOptions() {
  movieSelect.innerHTML = '';
  const t = theaters[Number(theaterSelect.value) || 0];
  t.movies.forEach((m) => {
    const opt = document.createElement('option');
    opt.value = m.title;
    opt.textContent = `${m.title} (${m.duration}m) — ${m.availableSeats()} seats`;
    movieSelect.appendChild(opt);
  });
}

function renderMoviesGrid() {
  moviesGrid.innerHTML = '';
  theaters.forEach((t) => {
    t.movies.forEach((m) => {
      const card = document.createElement('div');
      card.className = 'movie-card';
      const h = document.createElement('h3');
      h.textContent = m.title;
      const meta = document.createElement('div');
      meta.className = 'movie-meta';
      meta.textContent = `${t.name} • ${m.duration}m • ${m.availableSeats()} available`;
      const seatMap = document.createElement('div');
      seatMap.className = 'seat-map';
      m.seats.forEach((s) => {
        const seatEl = document.createElement('div');
        seatEl.className = 'seat' + (s.booked ? ' booked' : s instanceof VIPSeat ? ' vip' : '');
        seatEl.textContent = String(s.number);
        // attach metadata
        (seatEl as any)._seat = s;
        (seatEl as any)._movie = m;
        seatEl.addEventListener('click', () => {
          // only allow selection for currently selected movie
          const currentMovie = system.findMovieByTitle(movieSelect.value);
          if (currentMovie !== m) return;
          if (s.booked) return; // can't select booked
          const idx = selectedSeats.indexOf(s);
          if (idx === -1) selectedSeats.push(s);
          else selectedSeats.splice(idx, 1);
          updateSelectedUI();
          renderMoviesGrid();
        });
        if (selectedSeats.indexOf(s) !== -1) seatEl.classList.add('selected');
        seatMap.appendChild(seatEl);
      });

      card.appendChild(h);
      card.appendChild(meta);
      card.appendChild(seatMap);
      moviesGrid.appendChild(card);
    });
  });
}

theaterSelect.addEventListener('change', () => {
  renderMovieOptions();
});

bookBtn.addEventListener('click', () => {
  const movieTitle = movieSelect.value;
  const movie = system.findMovieByTitle(movieTitle);
  if (!movie) {
    showResult('Please select a valid movie', false);
    return;
  }

  const name = (userNameInput.value || '').trim();
  const email = (userEmailInput.value || '').trim();
  if (!name || !email) {
    showResult('Please enter your name and email', false);
    return;
  }

  let booking: Booking | null = null;
  const user = new User(name, email);

  if (selectedSeats.length > 0) {
    // ensure seats belong to the selected movie
    const valid = selectedSeats.every((s) => movie.seats.indexOf(s) !== -1 && !s.booked);
    if (!valid) {
      showResult('Selected seats are invalid for this movie', false);
      return;
    }
    // mark seats booked
    selectedSeats.forEach((s) => (s.booked = true));
    booking = new Booking(user, movie, selectedSeats.slice());
    system.bookings.push(booking);
  } else {
    const count = Math.max(1, Number(seatCountInput.value || 1));
    if (movie.availableSeats() < count) {
      showResult(`Only ${movie.availableSeats()} seats available for ${movie.title}`, false);
      return;
    }
    booking = system.createBooking(user, movie, count);
  }

  if (!booking) {
    showResult('Failed to create booking', false);
    return;
  }

  lastBooking = booking;
  // clear selection
  selectedSeats = [];
  updateSelectedUI();
  renderMovieOptions();
  renderMoviesGrid();
  showResult(`Successfully booked ${booking.seats.length} seat(s) for ${movie.title}! Total: ₹${booking.totalPrice}`, true);
});

cancelBtn.addEventListener('click', () => {
  if (!lastBooking) { showResult('No booking to cancel', false); return; }
  system.cancelBooking(lastBooking);
  showResult(`Cancelled booking for ${lastBooking.movie.title}`, true);
  lastBooking = null;
  renderMovieOptions();
  renderMoviesGrid();
});

function showResult(msg: string, success = true) {
  resultDiv.textContent = msg;
  resultDiv.className = 'result ' + (success ? 'success' : 'error');
}

function updateSelectedUI() {
  if (selectedSeats.length === 0) {
    selectedListDiv.textContent = 'None';
  } else {
    selectedListDiv.textContent = selectedSeats.map((s) => `#${s.number} (${s instanceof VIPSeat ? 'VIP' : 'Regular'} - ₹${s.getPrice()})`).join(', ');
  }
}

// initial render
renderTheaterOptions();
renderMovieOptions();
renderMoviesGrid();
