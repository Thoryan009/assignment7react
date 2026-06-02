# 🏏 BPL-DREAM 11

A React-based fantasy cricket team builder where users can earn coins, purchase players, create their dream XI, and manage their selected squad with real-time validation and notifications.

## 🚀 Live Demo

🔗 Add your live site link here

## 📂 GitHub Repository

🔗 Add your GitHub repository link here

---

## 📖 Project Overview

BPL-DREAM 11 is a fantasy cricket player selection application built with React. Users can earn virtual coins, browse available cricket players, purchase players based on their budget, and build a team of up to 6 players.

The application includes player selection validation, coin management, player removal functionality, and a responsive user interface inspired by the provided Figma design.

---

## 🛠 Technologies Used

* React.js
* JavaScript (ES6+)
* Vite
* React Toastify
* CSS3
* HTML5
* JSON Data

---

## ✨ Key Features

### 1️⃣ Coin Management System

* Users can earn coins by clicking the "Claim Free Credit" button.
* Player purchases deduct coins automatically.
* Insufficient balance notifications are displayed using React Toastify.

### 2️⃣ Smart Player Selection Validation

* Prevents duplicate player selection.
* Limits team size to a maximum of 6 players.
* Displays appropriate notifications for all validation scenarios.

### 3️⃣ Team Management

* Add players from the available player list.
* Remove players from the selected team.
* Switch between Available and Selected player views.
* "Add More Players" functionality for easy navigation.

---

## 🎯 Application Features

### Navbar

* Displays website logo and navigation items.
* Shows the user's current coin balance.

### Banner

* Attractive hero section.
* "Claim Free Credit" button to increase user coins.

### Available Players Section

* Displays all cricket players in card format.
* Shows:

  * Player Image
  * Player Name
  * Country
  * Role
  * Batting/Bowling Type
  * Price

### Selected Players Section

* Shows selected players.
* Displays selected player count.
* Allows player removal.

### Notifications

* All alerts implemented using React Toastify.

### Newsletter Section

* Responsive newsletter subscription area.

### Footer

* Fully designed footer based on Figma requirements.

---

## 📊 Player Data Structure

Each player contains:

```json
{
  "id": 1,
  "player_image": "https://randomuser.me/api/portraits/men/12.jpg",
  "name": "Virat Kohli",
  "country": "India",
  "image": "player-image-url",
  "role": "Batsman",
  "batting_style": "Right-Hand Bat",
  "price": 1200000
}
```

---

## ⚙️ Installation & Setup

### Clone the repository

```bash
git clone https://github.com/your-username/bpl-dream-11.git
```

### Navigate to project folder

```bash
cd bpl-dream-11
```

### Install dependencies

```bash
npm install
```

### Run the project

```bash
npm run dev
```

---

## 📌 Validation Rules

* User must have sufficient coins before selecting a player.
* A player cannot be selected more than once.
* Maximum selected player limit is 6.
* All validation messages are shown using React Toastify.

---

## 🎨 Responsive Design

The application is fully responsive and optimized for:

* Mobile Devices
* Tablets
* Desktop Screens

---

## 👨‍💻 Author

**MD. Anisul Haque Siam**

Built as part of the Programming Hero Assignment - 07.

⭐ If you like this project, don't forget to give it a star on GitHub!
