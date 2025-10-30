const express = require("express");
const router = express.Router();

//import model
const { Chapter } = require("../models");

//routes
//add new chapter
router.post("/new", async (req, res) => {
  try {
    //add new chapter
    const chapter = req.body;
    await Chapter.create(chapter);
    res.status(200).send({
      message: "successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured during adding new chapter",
      error,
    });
  }
});
//get all chapter
router.get("/", async (req, res) => {
  try {
    const listOfChapter = await Chapter.findAll();
    res.status(200).json(listOfChapter);
  } catch (error) {
    res.status(500).send({
      message: "an error accured while retrieving chapter data",
      error,
    });
  }
});
//update a chapter
router.put("/:id", async (req, res) => {
  try {
    //get the id
    const id = req.params.id;
    const { chapterNumber } = req.body;
    const updatedChapter = await Chapter.update(
      {

        chapterNumber: chapterNumber,
        
      },
      {where: { id: id}}
    );
    res.status(200).send({
      message: "successfully updated",
      data: updatedChapter,
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured when updating chapter record",
      error,
    });
  }
});
module.exports = router;