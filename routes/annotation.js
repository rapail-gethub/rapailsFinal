const express = require("express");
const router = express.Router();

//import model
const { Annotation } = require("../models");

//routes
//add new  annotation
router.post("/new", async (req, res) => {
  try {
    //add new  annotation
    const annotation = req.body;
    await Annotation.create(annotation);
    res.status(200).send({
      message: "successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured during adding new annotation",
      error,
    });
  }
});
//get all annotation
router.get("/", async (req, res) => {
  try {
    const listOfAnnotation = await Annotation.findAll();
    res.status(200).json(listOfAnnotation);
  } catch (error) {
    res.status(500).send({
      message: "an error accured while retrieving annotation data",
      error,
    });
  }
});
//update a annotation
router.put("/:id", async (req, res) => {
  try {
    //get the id
    const id = req.params.id;
    const { content } = req.body;
    const updatedAnnotation = await Annotation.update(
      {
        content: content,
      },
      {where: { id: id}}
    );
    res.status(200).send({
      message: "successfully updated",
      data: updatedAnnotation,
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured when updating annotation record",
      error,
    });
  }
});
//delete annotation
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const delAnno = await Annotation.destroy({
      where: { id: id },
    });
    res.status(200).send({
      message: "deleted succssesfully",
      annotation: delAnno,
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured while deleting annotation data",
      error,
    });
  }
});
module.exports = router;