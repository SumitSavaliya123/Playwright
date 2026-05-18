import fs from "fs";
import path from "path";

// ---- Helper: Log error to a file ----
function stripAnsi(str = "") {
  return str.replace(
    // Regex for ANSI escape codes
    /\x1B(?:[@-Z\\-_]|\[[0-?]*[ -/]*[@-~])/g,
    "",
  );
}

export function logError(username = "Unknown User", error) {
  const logDir = path.join(process.cwd(), "logs");
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
  }

  const currentDate = new Date()
    .toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })
    .split("/")
    .reverse()
    .map((n) => n.padStart(2, "0"))
    .join("-");

  const logFile = path.join(logDir, `error-log-${currentDate}.txt`);
  const timestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
  });

  // Strip ANSI codes from message and stack
  const cleanMessage = stripAnsi(error.message || "No message provided");
  const cleanStack = stripAnsi(error.stack || "No stack trace available");

  const logEntry = `\n[${timestamp}]\nUser: ${username}\nError: ${cleanMessage}\nStack: ${cleanStack}\n\n-------------------------------------------------------\n`;

  fs.appendFileSync(logFile, logEntry, "utf8");
  console.log(`📝 Error logged for ${username} in ${path.basename(logFile)}`);
}
