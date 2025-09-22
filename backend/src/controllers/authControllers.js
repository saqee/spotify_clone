import User from "../models/userModel.js"
export const authCallBack = async (req, res) => {
  try {
    const { id, firstName, lastName, imageUrl } = req.body

    const user = await User.findOne({ clerkId: id })
    if (!user) {
      await User.create({
        clerkId: id,
        fullName: `${firstName} ${lastName}`,
        imageUrl: imageUrl,
      })
      return res.status(201).json({ success: true, message: "User created" })
    }
  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: "Internal server error" })
  }
}
