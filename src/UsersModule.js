const fs = require("fs").promises;
const path = require("path");

class UsersModule {
  constructor() {
    this.usersPath = path.join(__dirname, "..", "data", "users.json");
  }

  async getUsers() {
    try {
      const data = await fs.readFile(this.usersPath, "utf8");
      return JSON.parse(data);
    } catch (error) {
      console.error("Error reading users file:", error);
      throw error;
    }
  }
}

module.exports = new UsersModule();
