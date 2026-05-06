import prisma from "../db/db.js";

// user register
export const regUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    const existing = await prisma.user.findUnique({
      where: { email },
    });

    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const user = await prisma.user.create({
      data: { name, email },
    });

    return res.json(user);
  } catch (err) {
    console.log("ERROR:", err);
    return res.status(500).json({ error: err.message });
  }
};

// get all users
export const allUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      include: { notes: true },
    });

    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// create note
export const createNote = async (req, res) => {
  try {
    const { title, content, userId } = req.body;

    const note = await prisma.note.create({
      data: {
        title,
        content,
        userId,
      },
    });

    res.json(note);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// get all notes
export const getAllNotes = async (req, res) => {
  try {
    const notes = await prisma.note.findMany({
      include: { user: true },
    });

    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};