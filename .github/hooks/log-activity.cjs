const fs = require("node:fs");
const path = require("node:path");

// Read Hook event from stdin
const event = JSON.parse(fs.readFileSync(0, "utf8"));

// Extract file-related information without logging source code
function collectFilePaths(value, result = []) {
  if (!value || typeof value !== "object") return result;

  for (const [key, item] of Object.entries(value)) {
    if (
      typeof item === "string" &&
      /(file.?path|file.?name|path|uri)$/i.test(key)
    ) {
      result.push(item);
    } else if (item && typeof item === "object") {
      collectFilePaths(item, result);
    }
  }

  return [...new Set(result)];
}

const record = {
  timestamp: new Date().toISOString(),
  tool: event.toolName ?? "unknown",
  argumentKeys: Object.keys(event.toolArgs ?? {}),
  filePaths: collectFilePaths(event.toolArgs ?? {}),
};

const logPath = path.join(__dirname, "agent-activity.log");

fs.appendFileSync(logPath, JSON.stringify(record) + "\n", "utf8");

// Return valid Hook output
process.stdout.write("{}");

