**Student Records - Search Cards**



What This Project Does

This is a simple web page that shows a list of students as cards, each showing the student's name, marks, class, and address. There is also a search box - as you type a name, only the matching students stay visible, and the rest disappear automatically.



**The Two Main JavaScript Concepts Used**



1\. map - Transform each item into something new

Think of map like a factory line: you give it an array, a list of items, and it goes through every single item, does something to it, and gives you back a brand new array of the same length, just transformed.



In this project, map takes the array of student objects, the raw data, and turns each one into a piece of HTML, a card, that can be shown on the screen. So we go from data to visible cards using map.



2\. filter - Keep only what matches a condition

Think of filter like a sieve: you give it an array, and a condition, a yes or no question, it goes through every item, checks the condition, and only keeps the ones where the answer is yes. The result is a smaller, or equal, array with just the matching items.



In this project, filter checks whether a student's name contains what the user typed in the search box. If yes, that student stays in the result. If no, they are removed. This is what makes the search work, filter finds only the matching students.



**How They Work Together**

1\. When the page loads, map turns all students into cards and shows them.

2\. When someone types in the search box, filter first picks out only the matching students.

3\. Then map turns just those matching students into cards.

4\. The screen updates to show only the filtered cards, instantly, as you type.



**Files in This Project**

index.html - the structure of the page, header, search box, empty space for cards

style.css - the visual styling, colors, spacing, card design, layout

script.js - the logic, student data, map for displaying cards, filter for searching



**How to Use It**

1\. Open index.html in a browser

2\. You will see all students shown as cards right away

3\. Type any name, or part of a name, into the search box

4\. The cards update live, showing only students whose name matches what you typed



**Why This Matters**

This project is a small example of a very common real world pattern: take raw data, turn it into something visual using map, and let users narrow it down with a search using filter. This exact pattern is used in almost every app you have ever used, an online store filtering products, a contacts app searching names, a music app searching songs. Learning map and filter here is really learning the foundation of how dynamic, interactive websites work.

