const { User } = require("../models/user.model");
const Session = require("../models/session.model");
const Goal = require("../models/goal.model");

const getDashboardStats = async (req, res) => {
  try {

    const totalUsers = await User.countDocuments();

    const totalSessions = await Session.countDocuments();

    const totalGoals = await Goal.countDocuments();

    const activeUsers = await User.countDocuments({
      refreshToken: { $ne: "" }
    });

    res.status(200).json({
      totalUsers,
      totalSessions,
      totalGoals,
      activeUsers
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};


// Get All Users
const getAllUsers = async (req, res) => {
  try {

    const users = await User.find()
      .select("-password -refreshToken")
      .sort({ createdAt: -1 });


    res.status(200).json({
      success: true,
      users
    });


  } catch(error){

    res.status(500).json({
      success:false,
      message:error.message
    });

  }
};



// Delete User
const deleteUser = async (req,res)=>{

  try{

    const { id } = req.params;


    const user = await User.findById(id);


    if(!user){
      return res.status(404).json({
        success:false,
        message:"User not found"
      });
    }


    await User.findByIdAndDelete(id);



    res.status(200).json({

      success:true,
      message:"User deleted successfully"

    });


  }catch(error){

    res.status(500).json({

      success:false,
      message:error.message

    });

  }

};


module.exports = {
    getDashboardStats,getDashboardStats,
  getAllUsers,
  deleteUser
}