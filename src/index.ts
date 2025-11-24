import express, { Request, Response } from "express";

const app = express();
const PORT = 3000;

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    page: "Home",
    message: "Welcome Irfan Official Page",
    description:
      "This is the home endpoint of my Express server built with Node.js and TypeScript.",
  });
});


app.get("/about", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    page: "About",
    name: "Irfan",
    city: "Karachi",
    interests: ["sports", "programming"],
    bio: "I am Irfan from Karachi. I like sports and I am a big fan of programming.",
  });
});

app.get("/bad-request", (_req: Request, res: Response) => {
  res.status(400).json({
    success: false,
    error: "Bad Request",
    message: "Your request was invalid ❌",
  });
});

app.get("/unauthorized", (_req: Request, res: Response) => {
  res.status(401).json({
    success: false,
    error: "Unauthorized",
    message: "You need to log in to access this resource 🔒",
  });
});

app.get("/server-error", (_req: Request, res: Response) => {
  res.status(500).json({
    success: false,
    error: "Internal Server Error",
    message: "Something went wrong on the server 💣",
  });
});

app.all(/.*/, (_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: "Not Found",
    message: "The page you are looking for does not exist ❌",
  });
});

app.listen(PORT, () => {
  console.log("======================================");
  console.log(`✅ Server is running on http://localhost:${PORT}`);
  console.log(
    "Test endpoints: /, /about, /bad-request, /unauthorized, /server-error"
  );
  console.log("======================================");
});
