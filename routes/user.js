const express = require("express");
const router = express.Router();

//import model
const { User } = require("../models");

//routes
//add new user
router.post("/new", async (req, res) => {
  try {
    //add new user
    const user = req.body;
    await User.create(user);
    res.status(200).send({
      message: "successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured during adding new user",
      error,
    });
  }
});
//get all user
router.get("/", async (req, res) => {
  try {
    const listOfUser = await User.findAll();
    res.status(200).json(listOfUser);
  } catch (error) {
    res.status(500).send({
      message: "an error accured while retrieving user data",
      error,
    });
  }
});
//update a user
router.put("/:id", async (req, res) => {
  try {
    //get the id
    const id = req.params.id;
    const { username, email, passwordHash } = req.body;
    const updatedUser = await User.update(
      {

        username: username,
        email: email,
        passwordHash: passwordHash,
        
      },
      {where: { id: id}}
    );
    res.status(200).send({
      message: "successfully updated",
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured when updating user record",
      error,
    });
  }
});
module.exports = router;