const { v4: uuidv4 } = require("uuid");
const users = [
    {
        id: uuidv4(),
        username: "rashida akther",
        email: "lalala@yahoo.com",
    },
    {
        id: uuidv4(),
        username: "aysha akther",
        email: "lalala@yahoo.com",
    }
];
module.exports = users;