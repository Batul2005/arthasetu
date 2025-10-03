Arthasetu - cleaned for deployment
----------------------------------
This copy has node_modules and .git removed so it's ready to be committed to a fresh Git repo and pushed to GitHub.

Quick local steps:
  1. Install Node.js (LTS).
  2. cd into the project folder.
  3. npm install
  4. npm run dev   # to run locally
  5. npm run build # to build for production -> 'dist' folder created

To deploy on Vercel (via GitHub):
  - Create a new GitHub repo and push this project (see commands in the main chat).
  - On vercel.com: Import Project -> select the created GitHub repo.
  - Vercel will detect the project. Build command: `npm run build`, Output directory: `dist`.
  - Environment variables: none required for static site.
