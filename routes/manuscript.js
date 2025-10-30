const express = require("express");
const router = express.Router();

//import model
const { Manuscript } = require("../models");

//routes
//add new manuscript
router.post("/new", async (req, res) => {
  try {
    //add new manuscript
    const manuscript = req.body;
    await Manuscript.create(manuscript);
    res.status(200).send({
      message: "successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured during adding new manuscript",
      error,
    });
  }
});
//get all manuscript
router.get("/", async (req, res) => {
  try {
    const listOfManuscripts = await Manuscript.findAll();
    res.status(200).json(listOfManuscripts);
  } catch (error) {
    res.status(500).send({
      message: "an error accured while retrieving manuscript data",
      error,
    });
  }
});
//update a manuscript
router.put("/:id", async (req, res) => {
  try {
    //get the id
    const id = req.params.id;
    const { title, language, date, origin, description, digitalcopyURL } = req.body;
    const updatedManuscripts = await Manuscript.update(
      {

        title: title,
        language: language,
        date: date,
        origin: origin,
        description: description,
        digitalcopyURL: digitalcopyURL,

      },
      {where: { id: id}}
    );
    res.status(200).send({
      message: "successfully updated",
      data: updatedManuscripts,
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured when updating manuscript record",
      error,
    });
  }
});
module.exports = router;