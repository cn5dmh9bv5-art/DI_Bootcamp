// ==========================================================
// Week 3 - Day 2 - Daily challenge : Creating Objects
// ==========================================================

class Video {
  constructor(title, uploader, time) {
    this.title = title;       // string
    this.uploader = uploader; // string
    this.time = time;         // number (seconds)
  }

  watch() {
    const message = `${this.uploader} watched all ${this.time} seconds of ${this.title}!`;
    console.log(message);
    return message;
  }
}

// First instance
const video1 = new Video("JavaScript Classes Explained", "Alice", 600);
video1.watch();

// Second instance with different values
const video2 = new Video("CSS Grid in 10 minutes", "Bob", 540);
video2.watch();

// Bonus: an array of objects is the best structure to store the data
// (each object keeps the title, uploader and time together)
const videosData = [
  { title: "Intro to Node.js", uploader: "Carol", time: 900 },
  { title: "Async/Await Deep Dive", uploader: "Dan", time: 1200 },
  { title: "Git for Beginners", uploader: "Eve", time: 780 },
  { title: "TypeScript Basics", uploader: "Frank", time: 1500 },
  { title: "SQL Joins Made Easy", uploader: "Grace", time: 660 },
];

// Bonus: loop through the array to instantiate the videos
const videos = videosData.map(({ title, uploader, time }) => new Video(title, uploader, time));
videos.forEach((video) => video.watch());
