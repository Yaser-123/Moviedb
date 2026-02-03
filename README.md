# 🎬 Movie App - Your Personal Movie Collection!

Hey there! Welcome to the Movie App! This is a super fun app where you can look at movies, search for your favorite ones, and save them to your favorites list. It's like having your own movie library on the computer!

## 🌟 What This App Does

- **See Popular Movies**: When you open the app, it shows you the most popular movies right now!
- **Search for Movies**: Type in a movie name and find it quickly!
- **Save Favorites**: Click the heart button on any movie to save it to your favorites. You can see all your favorite movies on a special page!
- **Easy Navigation**: Use the menu at the top to go between the home page and your favorites.

## 🛠️ What You Need Before Starting

Before you can run this app, you need to have these things on your computer:

1. **Node.js** - This is like the engine that makes the app work. Download it from [nodejs.org](https://nodejs.org/)
2. **A TMDB API Key** - This is a special password that lets the app get movie information. Don't worry, it's free!

### Getting Your TMDB API Key

1. Go to [themoviedb.org](https://www.themoviedb.org/)
2. Click "Join TMDB" and create a free account
3. After you sign up, go to your account settings
4. Click on "API" in the left menu
5. Click "Create" to make a new API key
6. Copy the API key (it looks like a long string of letters and numbers)

## 🚀 How to Run the App (Step by Step)

Follow these steps carefully, and you'll have the app running in no time!

### Step 1: Download the Code

If you got this code from GitHub, you can download it by clicking the green "Code" button and choosing "Download ZIP". Then unzip it to a folder on your computer.

### Step 2: Open the Folder in Your Computer

Open the folder where you put the code. It should have files like `package.json`, `src/`, and others.

### Step 3: Add Your Secret API Key

1. In the main folder, create a new file called `.env` (don't forget the dot at the beginning!)
2. Open the `.env` file with a text editor (like Notepad)
3. Add this line to the file:
   ```
   VITE_API_KEY=your_api_key_here
   ```
   Replace `your_api_key_here` with the API key you got from TMDB.

**Important**: Never share your `.env` file with anyone! It's already set up to be ignored by Git so it won't be uploaded to GitHub.

### Step 4: Install the App

Open your computer's command line (called Terminal on Mac/Linux, Command Prompt or PowerShell on Windows).

Type these commands one by one:

```bash
# Go to the app folder (replace with your actual folder path)
cd path/to/your/movie-app-folder

# Install all the things the app needs
npm install
```

### Step 5: Start the App

After installing, type this command:

```bash
npm run dev
```

You should see something like this:
```
VITE v5.4.11  ready in 2896 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h + enter to show help
```

### Step 6: Open in Your Browser

Open your web browser (like Chrome, Firefox, or Edge) and go to: `http://localhost:5173/`

That's it! Your movie app is now running! 🎉

## 🎮 How to Use the App

1. **Home Page**: See popular movies in a grid
2. **Search**: Type a movie name in the search box and click "Search"
3. **Add to Favorites**: Click the heart (♥) button on any movie card
4. **View Favorites**: Click "Favorites" in the top menu
5. **Remove from Favorites**: Click the heart again to remove a movie from favorites

## 🏗️ What Makes This App Work

This app is built with:
- **React** - A JavaScript library for building user interfaces
- **Vite** - A fast build tool that makes the app run quickly
- **React Router** - Helps navigate between different pages
- **TMDB API** - Provides all the movie information
- **CSS** - Makes everything look pretty!

## 📁 Project Structure

```
movie-app/
├── src/
│   ├── components/     # Reusable parts like movie cards and navigation
│   ├── contexts/       # Manages app data (like favorites)
│   ├── pages/          # Main pages (Home and Favorites)
│   ├── services/       # Talks to the movie API
│   └── css/            # Styles to make it look good
├── public/             # Static files
├── .env                # Your secret API key (don't share!)
└── package.json        # App information and dependencies
```

## 🐛 If Something Goes Wrong

- **"Command not found"**: Make sure Node.js is installed correctly
- **API errors**: Check that your API key in `.env` is correct
- **App won't start**: Try running `npm install` again
- **Movies not loading**: Check your internet connection

## 🎯 What You Learned

By running this app, you learned:
- How to set up a React project
- How to use APIs to get data
- How to manage state in an app
- How to make a multi-page website
- How to keep secrets safe with environment variables

Have fun exploring movies! 🍿🎬
