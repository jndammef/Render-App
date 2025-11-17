const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const jwt = require("jsonwebtoken");

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// MongoDB Connection
const mongoURI = `${process.env.MONGODB_URI}${process.env.DB_NAME}`;
mongoose
  .connect(mongoURI)
  .then(() => console.log("MongoDB connected to Portfolio database"))
  .catch((error) => console.error(`MongoDB connection error - ${error}`));

// Import Models
const Contact = require("./server/models/contact.model");
const Project = require("./server/models/project.model");
const Education = require("./server/models/education.model");
const User = require("./server/models/user.model");

const requireAuth = (req, res, next) => {
  try {
    const token = req.headers.token;
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const userid = payload.sub;
    req.userid = userid;
    return next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid Token" });
  }
};

const authRoutes = require("./server/routes/auth.routes");

app.get("/", function (req, res) {
  res.json({ message: "Welcome to My Portfolio application." });
});

// AUTH ROUTES
app.use("/api/auth", authRoutes);

// CONTACT ROUTES
app.get("/api/contacts", async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: "Error fetching contacts", error: error.message });
  }
});

app.get("/api/contacts/:id", async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }
    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: "Error fetching contact", error: error.message });
  }
});

app.post("/api/contacts", requireAuth, async (req, res) => {
  try {
    const contact = await Contact.create(req.body);
    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ message: "Error creating contact", error: error.message });
  }
});

app.put("/api/contacts/:id", requireAuth, async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }
    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: "Error updating contact", error: error.message });
  }
});

app.delete("/api/contacts/:id", requireAuth, async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }
    res.json({ message: "Contact deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting contact", error: error.message });
  }
});

app.delete("/api/contacts", requireAuth, async (req, res) => {
  try {
    const result = await Contact.deleteMany({});
    res.json({ message: `${result.deletedCount} contacts deleted successfully` });
  } catch (error) {
    res.status(500).json({ message: "Error deleting contacts", error: error.message });
  }
});

// PROJECT ROUTES
app.get("/api/projects", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Error fetching projects", error: error.message });
  }
});

app.get("/api/projects/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: "Error fetching project", error: error.message });
  }
});

app.post("/api/projects", requireAuth, async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: "Error creating project", error: error.message });
  }
});

app.put("/api/projects/:id", requireAuth, async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: "Error updating project", error: error.message });
  }
});

app.delete("/api/projects/:id", requireAuth, async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting project", error: error.message });
  }
});

app.delete("/api/projects", requireAuth, async (req, res) => {
  try {
    const result = await Project.deleteMany({});
    res.json({ message: `${result.deletedCount} projects deleted successfully` });
  } catch (error) {
    res.status(500).json({ message: "Error deleting projects", error: error.message });
  }
});

// QUALIFICATION ROUTES
app.get("/api/qualifications", async (req, res) => {
  try {
    const qualifications = await Education.find();
    res.json(qualifications);
  } catch (error) {
    res.status(500).json({ message: "Error fetching qualifications", error: error.message });
  }
});

app.get("/api/qualifications/:id", async (req, res) => {
  try {
    const qualification = await Education.findById(req.params.id);
    if (!qualification) {
      return res.status(404).json({ message: "Qualification not found" });
    }
    res.json(qualification);
  } catch (error) {
    res.status(500).json({ message: "Error fetching qualification", error: error.message });
  }
});

app.post("/api/qualifications", requireAuth, async (req, res) => {
  try {
    const qualification = await Education.create(req.body);
    res.status(201).json(qualification);
  } catch (error) {
    res.status(500).json({ message: "Error creating qualification", error: error.message });
  }
});

app.put("/api/qualifications/:id", requireAuth, async (req, res) => {
  try {
    const qualification = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!qualification) {
      return res.status(404).json({ message: "Qualification not found" });
    }
    res.json(qualification);
  } catch (error) {
    res.status(500).json({ message: "Error updating qualification", error: error.message });
  }
});

app.delete("/api/qualifications/:id", requireAuth, async (req, res) => {
  try {
    const qualification = await Education.findByIdAndDelete(req.params.id);
    if (!qualification) {
      return res.status(404).json({ message: "Qualification not found" });
    }
    res.json({ message: "Qualification deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting qualification", error: error.message });
  }
});

app.delete("/api/qualifications", requireAuth, async (req, res) => {
  try {
    const result = await Education.deleteMany({});
    res.json({ message: `${result.deletedCount} qualifications deleted successfully` });
  } catch (error) {
    res.status(500).json({ message: "Error deleting qualifications", error: error.message });
  }
});

// USER ROUTES
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
});

app.get("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user", error: error.message });
  }
});

app.post("/api/users", requireAuth, async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: "Error creating user", error: error.message });
  }
});

app.put("/api/users/:id", requireAuth, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Error updating user", error: error.message });
  }
});

app.delete("/api/users/:id", requireAuth, async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user", error: error.message });
  }
});

app.delete("/api/users", requireAuth, async (req, res) => {
  try {
    const result = await User.deleteMany({});
    res.json({ message: `${result.deletedCount} users deleted successfully` });
  } catch (error) {
    res.status(500).json({ message: "Error deleting users", error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
