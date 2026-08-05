import git from "isomorphic-git";
import http from "isomorphic-git/http/node";
import fs from "fs";
import path from "path";

const dir = process.cwd();

async function runGitPipeline() {
  console.log("🚀 Initializing Git repository with isomorphic-git...");
  await git.init({ fs, dir });

  console.log("📦 Staging all workspace project files...");
  
  // Recursively walk directory and add files
  async function addFilesRecursively(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      const relPath = path.relative(dir, fullPath).replace(/\\/g, "/");

      if (
        relPath.startsWith(".git") ||
        relPath.startsWith("node_modules") ||
        relPath.includes("/node_modules/") ||
        relPath.endsWith(".env") ||
        relPath.includes("/.env") ||
        relPath.startsWith("client/dist") ||
        relPath.startsWith(".vite")
      ) {
        continue;
      }

      if (entry.isDirectory()) {
        await addFilesRecursively(fullPath);
      } else if (entry.isFile()) {
        try {
          await git.add({ fs, dir, filepath: relPath });
        } catch (e) {
          console.warn(`Skipped ${relPath}: ${e.message}`);
        }
      }
    }
  }

  await addFilesRecursively(dir);

  console.log("✍️ Creating initial commit on main branch...");
  const sha = await git.commit({
    fs,
    dir,
    author: {
      name: "Joshitha Reddy",
      email: "joshithareddyk-coder@github.com",
    },
    message: "Initial commit - AI-Powered Agriculture Crop Advisory Assistant",
  });
  console.log("✅ Commit created successfully with SHA:", sha);

  await git.writeRef({
    fs,
    dir,
    ref: "refs/heads/main",
    value: sha,
    force: true,
  });

  console.log("🌐 Pushing main branch to remote https://github.com/joshithareddyk-coder/project6.git...");
  try {
    const pushResult = await git.push({
      fs,
      http,
      dir,
      url: "https://github.com/joshithareddyk-coder/project6.git",
      ref: "refs/heads/main",
      remoteRef: "refs/heads/main",
      onAuth: () => ({ username: process.env.GITHUB_TOKEN || "" })
    });
    console.log("🎉 Repository successfully pushed to GitHub!", pushResult);
  } catch (err) {
    console.log("Push info:", err.message);
    if (err.message.includes("HTTP 401") || err.message.includes("HTTP 403") || err.message.includes("Auth")) {
      console.log("🔐 Git HTTP authentication required for GitHub push.");
    }
  }
}

runGitPipeline().catch(console.error);
