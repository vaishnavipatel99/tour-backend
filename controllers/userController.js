import User from '../models/User.js'

//create new user
export const createUser = async (req, res) => {
    const newUser = new User(req.body);

    try {
        const savedUser = await newUser.save();

        res.status(200).json({
            sucess: true, 
            message: 'Successfully created', 
            data: savedUser,
         });
    } catch (err) {
        res
            .status(500).json({ sucess: false, message: 'Failed to create. Try again' })
    }
};

//update user
export const updateUser = async(req,res)=>{

    const id = req.params.id

    try {
        const updatedUser = await User.findByIdAndUpdate(id,{
            $set:req.body
        },{new:true})

        res.status(200).json({
            sucess: true, 
            message: 'Successfully updated', 
            data: updatedUser,
         });

    } catch (err) {
        res.status(500).json({
            sucess: false, 
            message: 'failed to update', 
         });
    }
};

//delete user
export const deleteUser = async(req,res)=>{
    const id = req.params.id
    try {
        await User.findByIdAndDelete(id);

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

//getSingle user
export const getSingleUser = async(req,res)=>{
    const id = req.params.id
    try {
        const user = await User.findById(id);

        res.status(200).json({
            sucess: true, 
            message: 'Successful', 
            data:user
         });

    } catch (err) {
        res.status(404).json({
            sucess: false, 
            message: 'not found', 
         });
    }
};

//getAll user
// export const getAllUser = async(req,res)=>{

//     try {
//         const users = await User.find({})

//         res.status(200).json({sucess: true, 
//             message: 'Successful', 
//             data:users
//         });
//     } catch (err) {
//         res.status(404).json({
//             sucess: false, 
//             message: 'not found', 
//          });
//     }
// };
export const getAllUser = async (req, res) => {
    try {
      const users = await User.find();
      res.status(200).json(users);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch users' });
    }
  };