const express = require("express");
const app = express();
const port = 3005;
const db = require("./models");
const manuscriptRouter = require("./routes/manuscript");
const userRouter = require("./routes/user");
const bookRouter = require("./routes/book");
const chapterRouter = require("./routes/chapter");
const verseRouter = require("./routes/verse");
const translationRouter = require("./routes/translation");
const annotationRouter = require("./routes/annotation");

app.use(express.json());

app.use("/api/manuscript", manuscriptRouter);
app.use("/api/user", userRouter);
app.use("/api/book", bookRouter);
app.use("/api/chapter", chapterRouter);
app.use("/api/verse", verseRouter);
app.use("/api/translation", translationRouter);
app.use("/api/annotation", annotationRouter);

db.sequelize.sync().then(() => {
  app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`);
  });
});
