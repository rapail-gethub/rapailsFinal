const express = require("express");
const router = express.Router();

//import model
const { Verse } = require("../models");

//routes
//add new verse
router.post("/new", async (req, res) => {
  try {
    //add new verse
    const verse = req.body;
    await Verse.create(verse);
    res.status(200).send({
      message: "successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured during adding new verse",
      error,
    });
  }
});
//get all verse
router.get("/", async (req, res) => {
  try {
    const listOfVerse = await Verse.findAll();
    res.status(200).json(listOfVerse);
  } catch (error) {
    res.status(500).send({
      message: "an error accured while retrieving verse data",
      error,
    });
  }
});
//update a verse
router.put("/:id", async (req, res) => {
  try {
    //get the id
    const id = req.params.id;
    const { verseNumber, text } = req.body;
    const updatedVerse = await Verse.update(
      {

        verseNumber: verseNumber,
        text: text,
        
      },
      {where: { id: id}}
    );
    res.status(200).send({
      message: "successfully updated",
      data: updatedVerse,
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured when updating user record",
      error,
    });
  }
});
module.exports = router;