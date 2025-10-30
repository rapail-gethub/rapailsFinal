const express = require("express");
const router = express.Router();

//import model
const { Translation } = require("../models");

//routes
//add new translation
router.post("/new", async (req, res) => {
  try {
    //add new translation
    const translation = req.body;
    await Translation.create(translation);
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
//get all translation
router.get("/", async (req, res) => {
  try {
    const listOfTranslation = await Translation.findAll();
    res.status(200).json(listOfTranslation);
  } catch (error) {
    res.status(500).send({
      message: "an error accured while retrieving manuscript data",
      error,
    });
  }
});
//update a translation
router.put("/:id", async (req, res) => {
  try {
    //get the id
    const id = req.params.id;
    const { language, transtlator, translationDate, description } = req.body;
    const updatedTranslation = await Translation.update(
      {

        language: language,
        transtlator: transtlator,
        translationDate: translationDate,
        description: description,
        
      },
      {where: { id: id}}
    );
    res.status(200).send({
      message: "successfully updated",
      data: updatedTranslation,
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured when updating chapter record",
      error,
    });
  }
});
//delete translation
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const delTrans = await Translation.destroy({
      where: { id: id },
    });
    res.status(200).send({
      message: "deleted succssesfully",
      annotation: delTrans,
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured while deleting translation data",
      error,
    });
  }
});
module.exports = router;