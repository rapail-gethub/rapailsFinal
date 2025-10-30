const express = require("express");
const router = express.Router();

//import model
const { Book } = require("../models");

//routes
//add new book
router.post("/new", async (req, res) => {
  try {
    //add new book
    const book = req.body;
    await Book.create(book);
    res.status(200).send({
      message: "successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured during adding new book",
      error,
    });
  }
});
//get all book
router.get("/", async (req, res) => {
  try {
    const listOfBook = await Book.findAll();
    res.status(200).json(listOfBook);
  } catch (error) {
    res.status(500).send({
      message: "an error accured while retrieving book data",
      error,
    });
  }
});
//update a book
router.put("/:id", async (req, res) => {
  try {
    //get the id
    const id = req.params.id;
    const { name, testament, order } = req.body;
    const updatedBook = await Book.update(
      {

        name: name,
        testament: testament,
        order: order,

      },
      {where: { id: id}}
    );
    res.status(200).send({
      message: "successfully updated",
      data: updatedBook,
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured when updating book record",
      error,
    });
  }
});
module.exports = router;