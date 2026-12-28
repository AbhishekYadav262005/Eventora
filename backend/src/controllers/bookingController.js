const bookingService = require('../services/bookingService');
const { validateBookTicketsInput } = require('../validators/bookingValidator');
const { parsePagination } = require('../validators/eventValidator');
const GlobalError = require('../utils/GlobalError');


async function bookEventTickets(req, res, next) {
  try {
    const validation = validateBookTicketsInput(req.body);
    if (!validation.isValid) {
      throw new GlobalError(validation.errors[0], 400, validation.errors);
    }

    const result = await bookingService.bookTickets({
      userId: req.user._id.toString(),
      eventId: req.params.id,
      tickets: validation.value.tickets,
    });

    return res.status(201).json({
      success: true,
      message: 'Tickets booked successfully.',
      data: result,
    });
  } catch (err) {
    return next(err);
  }
}


async function getMyBookings(req, res, next) {
  try {
    const bookings = await bookingService.getUserBookings(req.user._id.toString());
    return res.status(200).json({
      success: true,
      data: { bookings },
    });
  } catch (err) {
    return next(err);
  }
}


async function getAllBookings(req, res, next) {
  try {
    const pagination = parsePagination(req.query);
    const result = await bookingService.getAllBookings(pagination);
    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (err) {
    return next(err);
  }
}


async function cancelUserBooking(req, res, next) {
  try {
    const result = await bookingService.cancelBooking({
      userId: req.user._id.toString(),
      bookingId: req.params.id,
    });

    return res.status(200).json({
      success: true,
      message: 'Booking cancelled and seats restored.',
      data: result,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  bookEventTickets,
  getMyBookings,
  getAllBookings,
  cancelUserBooking,
};