import Tour from '../models/Tour.js'

// create new tour
export const createTour = async (req, res) => {
    const newTour = new Tour(req.body);

    try {
        const savedTour = await newTour.save();

        res.status(200).json({
            success: true, 
            message: 'Successfully created', 
            data: savedTour,
         });
    } catch (err) {
        res
            .status(500).json({ sucess: false, message: 'Failed to create. Try again' })
            // console.log(err);
            
    }
};



//update tour
export const updateTour = async(req,res)=>{

    const id = req.params.id

    try {
        const updatedTour = await Tour.findByIdAndUpdate(id,{
            $set:req.body
        },{new:true, runValidators: true})
        if (!updatedTour) {
            return res.status(404).json({ message: 'Tour not found' });
          }
        res.status(200).json({
            sucess: true, 
            message: 'Successfully updated', 
            data: updatedTour,
         });

    } catch (err) {
        console.error('Error updating tour:', err); // Log the full error
        res.status(500).json({
            sucess: false, 
            message: 'failed to update', 
            error: err.message,
         });
    }
};

//delete tour
export const deleteTour = async(req,res)=>{
    const id = req.params.id
    try {
        await Tour.findByIdAndDelete(id);

        res.status(200).json({
            sucess: true, 
            message: 'Successfully deleted', 
         });

    } catch (err) {
        res.status(500).json({
            sucess: false, 
            message: 'failed to delete', 
         });
    }
};

//getSingle tour
export const getSingleTour = async(req,res)=>{
    const id = req.params.id
    try {
        const tour = await Tour.findById(id).populate('reviews');

        res.status(200).json({
            sucess: true, 
            message: 'Successful', 
            data:tour
         });

    } catch (err) {
        res.status(404).json({
            sucess: false, 
            message: 'not found', 
         });
    }
};


//get all tours
export const getAllTour = async (req, res) => {
    // console.log("Request hit the getAllTour route");
    try {
      const tours = await Tour.find({});
      res.status(200).json({ success: true, data: tours });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Server error' });
    }
  };
  

//get tour by search

export const getTourBySearch = async (req, res) => {
    const city = new RegExp(req.query.city, 'i'); // case-insensitive regex
    const distance = parseInt(req.query.distance);
    const maxGroupSize = parseInt(req.query.maxGroupSize);
  
    try {
      // Greater than or equal to conditions
      const tours = await Tour.find({
        city,
        distance: { $gte: distance },
        maxGroupSize: { $gte: maxGroupSize },
      }).populate('reviews');
  
      if (!tours || tours.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'No tours found matching the criteria',
        });
      }
  
      res.status(200).json({
        success: true,
        message: 'Tours found successfully',
        data: tours,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: 'Server error',
      });
    }
  };
  


// export const getFeaturedTour = async (req, res) => {
//     const page = parseInt(req.query.page) || 0; // Handle pagination with page number
//     const limit = 20; // Define the limit per page
  
//     try {
//       const tours = await Tour.find()
//         .skip(page * limit) // Skip tours for pagination
//         .limit(limit);
  
//       res.status(200).json({
//         success: true,
//         data: tours,
//       });
//     } catch (err) {
//       res.status(500).json({
//         success: false,
//         message: 'Failed to fetch tours',
//       });
//     }
//   };

export const getFeaturedTour = async (req, res) => {
  const page = parseInt(req.query.page) || 0; // Handle pagination with page number
  const limit = 12; // Define the limit per page

  try {
      // Only fetch tours where isFeatured is true
      const tours = await Tour.find({ featured: true })
          .skip(page * limit) // Skip tours for pagination
          .limit(limit);

      if (!tours || tours.length === 0) {
          return res.status(404).json({
              success: false,
              message: 'No featured tours found',
          });
      }

      res.status(200).json({
          success: true,
          data: tours,
      });
  } catch (err) {
      res.status(500).json({
          success: false,
          message: 'Failed to fetch featured tours',
      });
  }
};

  


//get tour counts
export const getTourCount = async(req,res)=>{
    try {
        const tourCount = await Tour.estimatedDocumentCount()

        res.status(200).json({sucess:true,data:tourCount});
    } catch (err) {
        res.status(500).json({sucess:false, message:"failed to fetch"})
    }
}
