import express from "express";
import {authenticate} from "../middleware/authenticate.js";
import {authorizeModification} from "../middleware/authorize.js";
import {getWatchlist, addMovie, updateMovie, deleteMovie} from "../utils/db.js";
const router = express.Router();

router.get("/:userId", authenticate, (req, res) => {
    return res.status(200).send(getWatchlist(Number(req.params.userId)));
});

router.post("/:userId/movies", authenticate, authorizeModification, (req, res) => {    
    const {title, genre} = req.body;
    addMovie(Number(req.params.userId), {title, genre});
    return res.status(201).json("OK");
});

router.put("/:userId/movies/:movieId", authenticate, authorizeModification, (req, res) => {
    const {title, genre, watched} = req.body;
    updateMovie(Number(req.params.userId), Number(req.params.movieId), {title, genre, watched});
    return res.status(200).json("ok");
});

router.delete("/:userId/movies/:movieId", authenticate, authorizeModification, (req, res) => {
    deleteMovie(Number(req.params.userId), Number(req.params.movieId));
    return res.status(200).json("ok");
});

export default router;
