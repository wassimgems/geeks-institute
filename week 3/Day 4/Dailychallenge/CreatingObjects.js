
class Video {
  constructor(title, uploader, time) {
    this.title = title;
    this.uploader = uploader;
    this.time = time;
  }

  watch() {
    console.log(`${this.uploader} watched all ${this.time} of ${this.title}!`);
  }
}


const video1 = new Video("JavaScript OOP Basics", "Sara", 420);
video1.watch();



const video2 = new Video("DOM Events Deep Dive", "Youssef", 680);
video2.watch();



const videosData = [
  { title: "Intro to Async/Await", uploader: "Nadia", time: 510 },
  { title: "CSS Grid Crash Course", uploader: "Omar", time: 740 },
  { title: "Array Methods Explained", uploader: "Salma", time: 390 },
  { title: "Git Workflow Tips", uploader: "Karim", time: 600 },
  { title: "Debugging in DevTools", uploader: "Lina", time: 455 },
];


const videoInstances = videosData.map(
  ({ title, uploader, time }) => new Video(title, uploader, time)
);

videoInstances.forEach((video) => video.watch());