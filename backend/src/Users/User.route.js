const { Router } = require("express");
const User = require("./user.modle");
const generateToken = require("../Middleware/gernerayteToken");

const router = Router();
//hh

router.post("/register", async (req, res) => {
  try {
    console.log(req.body);
    const { email, password } = req.body;
    const username = "username"
    const user =await new User({ email, username, password });
    console.log(user)
    await user.save();
    res.status(201).send({ message: "User registered successfully" });
  } catch (error) {
    console.error("Error registering user", error);
    res.status(500).send({ message: "Error registering user" });
  }
});

//login
router.post("/login", async (req, res) => {
  const {email ,password } = req.body

  // console.log(email , password )

  try {
    const user = await User.findOne({ email });

    console.log(user)

    if (!user) {
      return res.status(404).send({ message: "user not found" });
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).send({ message: "wrong password" });
    }

    const token = await generateToken(user._id);

    console.log(
      res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
      })
    );

    res.status(200).send({
      message: "logged in sucsefuly",
      token,
      user: {
        _id: user._id,
        email: user.email,
        username: user.username,
        role: user.role,
        // profileImage: user.profileImage,
        // bio: user.bio,
        // profession: user.profession,
      },
    });
  } catch (error) {
    console.error("Error logged in user", error);
    res.status(500).send({ message: "Error logged in user" });
  }
});
//logout endpoint
router.post("/Logout", (req, res) => {
  res.clearCookie("token"),
    res.status(200).send({ message: "Logged out succesfully" });
});

//delete
router.delete("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).send({ message: "user not found" });
    }
    res.status(200).send({ message: "user deleted successfully" });
  } catch (error) {
    console.error("Error deleting user", error);
    res.status(500).send({ message: "error deleting user" });
  }
});

//get all users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find({}, "_id email role").sort({ createdAt: -1 });
    res.status(200).send(users);
  } catch (error) {
    console.error("Error fetching user", error);
    res.status(500).send({ message: "error fetching user" });
  }
});

// update users role
router.put("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;
    const user = await User.findByIdAndUpdate(id, { role }, { new: true });
    if (!user) {
      return res.status(404).send({ message: "User not found" });
    }
    res.status(200).send({ message: "user role Updated Successfully", user });
  } catch (error) {
    console.error("Error updating user role", error);
    res.status(500).send({ message: "Error updating user role" });
  }
});

// edit or edit profil
router.patch("/edit-profile", async (req, res) => {
  try {
    const { userId, username, profileImage, bio, profession } = req.body;
    if (!userId) {
      return res.status(400).send({ message: "user ID is required" });
    }
    const user = await User.findById(userId);
    console.log(user);
    if (!user) {
      return res.status(400).send({ message: "user not found" });
    }
    if (username !== undefined) user.username = username;
    if (profileImage !== undefined) user.profileImage = profileImage;
    if (bio !== undefined) user.bio = bio;
    if (profession !== undefined) user.profession = profession;

    await user.save();
    res.status(200).send({
      message: "profile updated successfully",
      user: {
        _id: user._id,
        email: user.email,
        username: user.username,
        role: user.role,
        profileImage: user.profileImage,
        bio: user.bio,
        profession: user.profession,
      },
    });
  } catch (error) {
    console.error("error updating user profile", error);
    res.status(500).send({ message: "error updating user profile" });
  }
});

module.exports = router;
