import mongoose from "mongoose"

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
    },
    imageUrl: {
      type: String,
    },
    clerkId: {
      type: String,
    },
  },
  { timestamps: true }
)

const User = mongoose.model("User", userSchema)

export default User
