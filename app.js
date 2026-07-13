const fs = require("fs");
const command = process.argv[2];
const fileName = process.argv[3];
const searchWord = process.argv[4];

if (command === "cat") {
    try {
        const data = fs.readFileSync(fileName, "utf8");
        console.log(data);
    } catch (err) {
        console.log("Error: File not found.");
    }
  }

else if (command === "wc") {
  try {
      const data = fs.readFileSync(fileName, "utf8");
      const lines = data
          .split("\n")
          .filter(line => line.trim() !== "");

      console.log("Number of lines:", lines.length);
  } catch (err) {
    console.log("Error: File not found.");
  }
}

else if (command === "head") {
  try {
      const data = fs.readFileSync(fileName, "utf8");
      const lines = data.split("\n");

      for (let i = 0; i < Math.min(10, lines.length); i++) {
          console.log(lines[i]);
      }

  } catch (err) {
    console.log("Error: File not found.")
  }
}

else if (command === "tail") {
  try {
      const data = fs.readFileSync(fileName, "utf8");
      const lines = data.split("\n");

      const start = Math.max(0, lines.length - 10);

      for (let i = start; i < lines.length; i++) {
        if (lines[i].trim() !== ""){
            console.log(lines[i]);
        }
      }
  } catch (err) {
      console.log("Error: File not found.");
  }
}

else if (command === "grep") {
  try {
      const data = fs.readFileSync(fileName, "utf8");
      const lines = data.split("\n");

      for (const line of lines) {
        if (line.includes(searchWord)) {
            console.log(line);
        }
      }

  } catch (err) {
      console.log("Error: File not found");
  }
}

else if (command === "enhancedGrep") {
  try {
      const data = fs.readFileSync(fileName, "utf8");
      const lines = data.split("\n");

      let matchCount = 0;

      for (const line of lines) {
          if (line.includes(searchWord)) {
            console.log(line);
            matchCount++;
          }
      }
      console.log("\nTotal matches:", matchCount);
  
  } catch (err) {
    console.log("Error: File not found.");
  }
}