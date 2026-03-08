# Countdown Timer

## Project Overview

This project is a **1-hour countdown timer** built using **HTML, CSS, and JavaScript**. The timer displays the remaining time in **MM:SS format** and provides controls to **start, pause, and reset** the countdown. When the timer reaches zero, a message is displayed to inform the user that the countdown has finished.

## Features

* 1-hour countdown timer
* Time displayed in **MM:SS format**
* **Start**, **Pause**, and **Reset** buttons
* Prevents the timer from going into negative values
* Displays a message when the timer reaches **00:00**
* Styled timer interface using CSS

## Technologies Used

* **HTML** – Structure of the timer interface
* **CSS** – Styling and layout of the timer display and buttons
* **JavaScript** – Countdown logic and button functionality

## Project Structure

```
project-folder/
│
├── index.html      # Structure of the timer
├── style.css       # Styling for the timer UI
├── script.js       # Countdown timer functionality
├── .gitignore      # Ignored files for Git
└── README.md       # Project documentation
```

## How the Timer Works

1. The timer starts from **60 minutes (01:00:00)** and displays time in **MM:SS format**.
2. When the **Start** button is clicked, the countdown begins.
3. The **Pause** button temporarily stops the timer.
4. The **Reset** button sets the timer back to the initial value.
5. When the timer reaches **00:00**, the countdown stops and a completion message is shown.

## How to Run the Project

1. Download or clone the repository.
2. Open the project folder.
3. Run the `index.html` file in any web browser.
