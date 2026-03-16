import { UserService } from "./services/userService.js";

async function start() {
  try {
    // READ
    const users = await UserService.getAll();
    console.log("Users:", users);

    // CREATE
    const newUser = await UserService.create({
      name: "Baktybay",
      username: "syron11",
    });

    console.log("Created:", newUser);
  } catch (error) {
    console.error(error);
  }
}

start();
