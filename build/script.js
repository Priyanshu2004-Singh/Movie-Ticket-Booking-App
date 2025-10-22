"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// Seat classes
var Seat = /** @class */ (function () {
    function Seat(number) {
        this.number = number;
        this.booked = false;
    }
    Seat.prototype.getPrice = function () {
        return 0;
    };
    return Seat;
}());
var RegularSeat = /** @class */ (function (_super) {
    __extends(RegularSeat, _super);
    function RegularSeat() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    RegularSeat.prototype.getPrice = function () {
        return 300;
    };
    return RegularSeat;
}(Seat));
var VIPSeat = /** @class */ (function (_super) {
    __extends(VIPSeat, _super);
    function VIPSeat() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    VIPSeat.prototype.getPrice = function () {
        return 500;
    };
    return VIPSeat;
}(Seat));
// Movie
var Movie = /** @class */ (function () {
    function Movie(title, duration, price, seats) {
        this.title = title;
        this.duration = duration;
        this.price = price;
        this.seats = seats;
    }
    Movie.prototype.availableSeats = function () {
        return this.seats.filter(function (s) { return !s.booked; }).length;
    };
    return Movie;
}());
// Theater
var Theater = /** @class */ (function () {
    function Theater(name, location, movies) {
        if (movies === void 0) { movies = []; }
        this.name = name;
        this.location = location;
        this.movies = movies;
    }
    return Theater;
}());
// User
var User = /** @class */ (function () {
    function User(name, email) {
        this.name = name;
        this.email = email;
    }
    return User;
}());
// Booking
var Booking = /** @class */ (function () {
    function Booking(user, movie, seats) {
        this.user = user;
        this.movie = movie;
        this.seats = seats;
        this.totalPrice = seats.reduce(function (s, seat) { return s + seat.getPrice(); }, 0);
    }
    return Booking;
}());
// Booking system implementing interfaces
var BookingSystem = /** @class */ (function () {
    function BookingSystem(theaters) {
        this.bookings = [];
        this.theaters = theaters;
    }
    BookingSystem.prototype.findMovieByTitle = function (title) {
        for (var _i = 0, _a = this.theaters; _i < _a.length; _i++) {
            var t = _a[_i];
            for (var _b = 0, _c = t.movies; _b < _c.length; _b++) {
                var m = _c[_b];
                if (m.title === title)
                    return m;
            }
        }
        return undefined;
    };
    BookingSystem.prototype.bookSeat = function (count) {
        // For UI this method won't be called directly without movie context
        return null;
    };
    BookingSystem.prototype.calculatePrice = function (movie, count) {
        // naive pick of cheapest available seats
        var available = movie.seats.filter(function (s) { return !s.booked; }).sort(function (a, b) { return a.getPrice() - b.getPrice(); });
        var pick = available.slice(0, count);
        return pick.reduce(function (s, seat) { return s + seat.getPrice(); }, 0);
    };
    BookingSystem.prototype.cancelBooking = function (booking) {
        var idx = this.bookings.indexOf(booking);
        if (idx === -1)
            return false;
        // mark seats available
        booking.seats.forEach(function (s) { return (s.booked = false); });
        this.bookings.splice(idx, 1);
        return true;
    };
    BookingSystem.prototype.createBooking = function (user, movie, count) {
        var available = movie.seats.filter(function (s) { return !s.booked; });
        if (available.length < count)
            return null;
        var seatsToBook = available.slice(0, count);
        seatsToBook.forEach(function (s) { return (s.booked = true); });
        var booking = new Booking(user, movie, seatsToBook);
        this.bookings.push(booking);
        return booking;
    };
    return BookingSystem;
}());
// --- Sample data ---
function buildSampleTheaters() {
    var movie1Seats = [];
    for (var i = 1; i <= 30; i++) {
        movie1Seats.push(i % 7 === 0 ? new VIPSeat(i) : new RegularSeat(i));
    }
    var movie2Seats = [];
    for (var i = 1; i <= 20; i++) {
        movie2Seats.push(i % 5 === 0 ? new VIPSeat(i) : new RegularSeat(i));
    }
    var m1 = new Movie('Avengers: Endgame', 181, 300, movie1Seats);
    var m2 = new Movie('Interstellar', 169, 300, movie2Seats);
    var t1 = new Theater('Cineplex 1', 'Downtown', [m1, m2]);
    var m3Seats = [];
    for (var i = 1; i <= 25; i++)
        m3Seats.push(i % 6 === 0 ? new VIPSeat(i) : new RegularSeat(i));
    var m3 = new Movie('Jurassic Park', 127, 250, m3Seats);
    var t2 = new Theater('Majestic', 'Uptown', [m3]);
    return [t1, t2];
}
// --- DOM & wiring ---
var theaters = buildSampleTheaters();
var system = new BookingSystem(theaters);
var theaterSelect = document.getElementById('theaterSelect');
var movieSelect = document.getElementById('movieSelect');
var seatCountInput = document.getElementById('seatCount');
var bookBtn = document.getElementById('bookBtn');
var cancelBtn = document.getElementById('cancelBtn');
var moviesGrid = document.getElementById('moviesGrid');
var resultDiv = document.getElementById('result');
var selectedListDiv = document.getElementById('selectedList');
var userNameInput = document.getElementById('userName');
var userEmailInput = document.getElementById('userEmail');
var selectedSeats = [];
var lastBooking = null;
function renderTheaterOptions() {
    theaterSelect.innerHTML = '';
    theaters.forEach(function (t, idx) {
        var opt = document.createElement('option');
        opt.value = String(idx);
        opt.textContent = "".concat(t.name, " \u2014 ").concat(t.location);
        theaterSelect.appendChild(opt);
    });
}
function renderMovieOptions() {
    movieSelect.innerHTML = '';
    var t = theaters[Number(theaterSelect.value) || 0];
    t.movies.forEach(function (m) {
        var opt = document.createElement('option');
        opt.value = m.title;
        opt.textContent = "".concat(m.title, " (").concat(m.duration, "m) \u2014 ").concat(m.availableSeats(), " seats");
        movieSelect.appendChild(opt);
    });
}
function renderMoviesGrid() {
    moviesGrid.innerHTML = '';
    theaters.forEach(function (t) {
        t.movies.forEach(function (m) {
            var card = document.createElement('div');
            card.className = 'movie-card';
            var h = document.createElement('h3');
            h.textContent = m.title;
            var meta = document.createElement('div');
            meta.className = 'movie-meta';
            meta.textContent = "".concat(t.name, " \u2022 ").concat(m.duration, "m \u2022 ").concat(m.availableSeats(), " available");
            var seatMap = document.createElement('div');
            seatMap.className = 'seat-map';
            m.seats.forEach(function (s) {
                var seatEl = document.createElement('div');
                seatEl.className = 'seat' + (s.booked ? ' booked' : s instanceof VIPSeat ? ' vip' : '');
                seatEl.textContent = String(s.number);
                // attach metadata
                seatEl._seat = s;
                seatEl._movie = m;
                seatEl.addEventListener('click', function () {
                    // only allow selection for currently selected movie
                    var currentMovie = system.findMovieByTitle(movieSelect.value);
                    if (currentMovie !== m)
                        return;
                    if (s.booked)
                        return; // can't select booked
                    var idx = selectedSeats.indexOf(s);
                    if (idx === -1)
                        selectedSeats.push(s);
                    else
                        selectedSeats.splice(idx, 1);
                    updateSelectedUI();
                    renderMoviesGrid();
                });
                if (selectedSeats.indexOf(s) !== -1)
                    seatEl.classList.add('selected');
                seatMap.appendChild(seatEl);
            });
            card.appendChild(h);
            card.appendChild(meta);
            card.appendChild(seatMap);
            moviesGrid.appendChild(card);
        });
    });
}
theaterSelect.addEventListener('change', function () {
    renderMovieOptions();
});
bookBtn.addEventListener('click', function () {
    var movieTitle = movieSelect.value;
    var movie = system.findMovieByTitle(movieTitle);
    if (!movie) {
        showResult('Please select a valid movie', false);
        return;
    }
    var name = (userNameInput.value || '').trim();
    var email = (userEmailInput.value || '').trim();
    if (!name || !email) {
        showResult('Please enter your name and email', false);
        return;
    }
    var booking = null;
    var user = new User(name, email);
    if (selectedSeats.length > 0) {
        // ensure seats belong to the selected movie
        var valid = selectedSeats.every(function (s) { return movie.seats.indexOf(s) !== -1 && !s.booked; });
        if (!valid) {
            showResult('Selected seats are invalid for this movie', false);
            return;
        }
        // mark seats booked
        selectedSeats.forEach(function (s) { return (s.booked = true); });
        booking = new Booking(user, movie, selectedSeats.slice());
        system.bookings.push(booking);
    }
    else {
        var count = Math.max(1, Number(seatCountInput.value || 1));
        if (movie.availableSeats() < count) {
            showResult("Only ".concat(movie.availableSeats(), " seats available for ").concat(movie.title), false);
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
    showResult("Successfully booked ".concat(booking.seats.length, " seat(s) for ").concat(movie.title, "! Total: \u20B9").concat(booking.totalPrice), true);
});
cancelBtn.addEventListener('click', function () {
    if (!lastBooking) {
        showResult('No booking to cancel', false);
        return;
    }
    system.cancelBooking(lastBooking);
    showResult("Cancelled booking for ".concat(lastBooking.movie.title), true);
    lastBooking = null;
    renderMovieOptions();
    renderMoviesGrid();
});
function showResult(msg, success) {
    if (success === void 0) { success = true; }
    resultDiv.textContent = msg;
    resultDiv.className = 'result ' + (success ? 'success' : 'error');
}
function updateSelectedUI() {
    if (selectedSeats.length === 0) {
        selectedListDiv.textContent = 'None';
    }
    else {
        selectedListDiv.textContent = selectedSeats.map(function (s) { return "#".concat(s.number, " (").concat(s instanceof VIPSeat ? 'VIP' : 'Regular', " - \u20B9").concat(s.getPrice(), ")"); }).join(', ');
    }
}
// initial render
renderTheaterOptions();
renderMovieOptions();
renderMoviesGrid();
