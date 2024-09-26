import Booking from '../models/Booking.js'

//create new booking
export const createBooking = async(req,res)=>{
    const newBooking = new Booking(req.body)
    try {
        const savedBooking = await newBooking.save()
        res.status(200)
        .json({
            success:true,
            message:'your tour is booked',
            data:savedBooking
        });
    } catch (error) {
        res.status(500)
        .json({
            success:false,
            message:'internal server error'
        });
    }
};

//get single booking
export const getBooking = async(req,res)=>{
    const id = req.params.id

    try {
        const book = await Booking.findById(id)
        res.status(200)
        .json({
            success:true,
            message:'successful',
            data:book
        });

    } catch (err) {
        res.status(404)
        .json({
            success:false,
            message:'not found'
        });
    }
};


//get all booking
export const getAllBooking = async(req,res)=>{

    try {
        const books = await Booking.find()
        res.status(200)
        .json({
            success:true,
            message:'successful',
            data:books
        });

    } catch (err) {
        res.status(500)
        .json({
            success:false,
            message:'internal server error'
        });
    }
};

// Delete a booking
export const deleteBooking = async (req, res) => {
    const id = req.params.id; // Get booking ID from URL params
  
    try {
      const booking = await Booking.findByIdAndDelete(id); // Find and delete the booking
      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Booking not found',
        });
      }
      res.status(200).json({
        success: true,
        message: 'Booking deleted successfully',
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: 'Failed to delete booking',
      });
    }
  };
  