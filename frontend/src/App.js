import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [ticket, setTicket] = useState({
    movieName: "",
    theatre: "",
    date: "",
    time: "",
    price: "",
    availableSeats: ""
  });

  const [booking, setBooking] = useState({
    customerName: "",
    movieName: "",
    seats: ""
  });

  const [tickets, setTickets] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");

  const handleTicketChange = (e) => {
    setTicket({
      ...ticket,
      [e.target.name]: e.target.value
    });
  };

  const handleBookingChange = (e) => {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value
    });
  };

  const getTickets = async () => {
    const res = await axios.get("http://localhost:5000/tickets");
    setTickets(res.data);
  };

  const getBookings = async () => {
    const res = await axios.get("http://localhost:5000/bookings");
    setBookings(res.data);
  };

  useEffect(() => {
    getTickets();
    getBookings();
  }, []);

  const addTicket = async () => {
    await axios.post("http://localhost:5000/tickets", ticket);

    alert("Ticket Added");

    setTicket({
      movieName: "",
      theatre: "",
      date: "",
      time: "",
      price: "",
      availableSeats: ""
    });

    getTickets();
  };

  const bookTicket = async () => {

    const selectedTicket = tickets.find(
      (t) => t.movieName === booking.movieName
    );

    const total =
      Number(selectedTicket.price) * Number(booking.seats);

    await axios.post("http://localhost:5000/bookings", {
      ...booking,
      total,
      date: new Date().toLocaleDateString()
    });

    alert("Ticket Booked");

    setBooking({
      customerName: "",
      movieName: "",
      seats: ""
    });

    getBookings();
  };

  const deleteBooking = async (id) => {
    await axios.delete(`http://localhost:5000/bookings/${id}`);
    getBookings();
  };

  return (
    <div className="app">

      <h1>Ticket Booking System</h1>

      <div className="form-box">
        <h2>Add Ticket</h2>

        <input
          name="movieName"
          placeholder="Movie Name"
          value={ticket.movieName}
          onChange={handleTicketChange}
        />

        <input
          name="theatre"
          placeholder="Theatre"
          value={ticket.theatre}
          onChange={handleTicketChange}
        />

        <input
          name="date"
          placeholder="Date"
          value={ticket.date}
          onChange={handleTicketChange}
        />

        <input
          name="time"
          placeholder="Time"
          value={ticket.time}
          onChange={handleTicketChange}
        />

        <input
          name="price"
          placeholder="Price"
          value={ticket.price}
          onChange={handleTicketChange}
        />

        <input
          name="availableSeats"
          placeholder="Available Seats"
          value={ticket.availableSeats}
          onChange={handleTicketChange}
        />

        <button onClick={addTicket}>Add Ticket</button>
      </div>

      <div className="form-box">
        <h2>Book Ticket</h2>

        <input
          name="customerName"
          placeholder="Customer Name"
          value={booking.customerName}
          onChange={handleBookingChange}
        />

        <input
          name="movieName"
          placeholder="Movie Name"
          value={booking.movieName}
          onChange={handleBookingChange}
        />

        <input
          name="seats"
          placeholder="Seats"
          value={booking.seats}
          onChange={handleBookingChange}
        />

        <button onClick={bookTicket}>
          Book Ticket
        </button>
      </div>

      <h2>Available Tickets</h2>

      <input
        type="text"
        placeholder="Search Movie"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {tickets
        .filter((t) =>
          t.movieName.toLowerCase().includes(search.toLowerCase())
        )
        .map((t) => (
          <div className="card" key={t._id}>
            <h3>{t.movieName}</h3>
            <p>Theatre: {t.theatre}</p>
            <p>Date: {t.date}</p>
            <p>Time: {t.time}</p>
            <p>Price: ₹{t.price}</p>
            <p>Seats: {t.availableSeats}</p>
          </div>
        ))}

      <h2>Bookings</h2>

      {bookings.map((b) => (
        <div className="card" key={b._id}>
          <h3>{b.customerName}</h3>
          <p>Movie: {b.movieName}</p>
          <p>Seats: {b.seats}</p>
          <p>Total: ₹{b.total}</p>

          <button
            onClick={() => deleteBooking(b._id)}
          >
            Cancel Booking
          </button>
        </div>
      ))}

    </div>
  );
}

export default App;