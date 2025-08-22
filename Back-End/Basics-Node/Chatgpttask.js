const fs = require("fs");

const taskhandler = (req, res) => {
  const url = req.url;
  const method = req.method;

  if (url === "/form") {
    res.write(`
      <html>
        <head><title>Feedback Form</title></head>
        <body>
          <form action="/submit-feedback" method="POST">
            <input type="text" name="Name" placeholder="Your Name" required />
            <br/><br>
            <textarea name="Message" placeholder="Your Feedback" required></textarea>
            <br/><br>
            <button type="submit">Submit</button>
          </form>
        </body>
      </html>
    `);
    return res.end();
  }
  if (url === "/submit-feedback" && method === "POST") {
    const body = [];
    req.on("data", (chunk) => {
      body.push(chunk);
    });
    return req.on("end", () => {
      const parsedBody = Buffer.concat(body).toString(); // Converts buffer to string
      const message = parsedBody; // Extracts value from form input
      console.log(message);

      fs.writeFile("feedback.txt", message, () => {
        res.write("<html><h1>Thank you For Feedback</h1></html>"); // Response header for redirection
        res.write(`<html><h1>${message}</h1></html>`); // Res
        return res.end();
      });
    });
  }
};
module.exports = taskhandler;

