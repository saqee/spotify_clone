import User from "../models/userModel.js"
export const getAllUsers = async (req, res) => {
  try {
    const currentUserId = req.auth.userId
    const users = await User.find({})
    return res.status(200).json(users)
  } catch (error) {
    console.log(error)
  }
}

/* {
      clerkId: {
        $ne: currentUserId,
      },
    } */
