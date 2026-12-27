# Probability Through Puzzles, in a terminal

All the puzzles from the website, for a terminal such as Ghostty. It needs Node.js 20 or later and nothing else, and it works without an internet connection.

From the top folder of this project:

    node cli             all the puzzles
    node cli ten         ten to start with
    node cli monty       one puzzle, by name or number

The keys you can use are always shown at the bottom. Press `tab` to go from Play to Test to Why.

It reads the puzzles from `../website-source`, so a change there shows up here too. Your guesses are kept in `.probability-through-puzzles.json` in your home folder. They're separate from the website's.
