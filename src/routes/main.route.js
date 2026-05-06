import {
    regUser,
    allUsers,
    createNote,
    getAllNotes
} from "../controller/user.controller.js"

import express from "express"

const route = express.Router()

route.post("/reg-user",regUser)
route.get("/all-users",allUsers)
route.post("/create-note",createNote)
route.get("/all-notes",getAllNotes)

export default route