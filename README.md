# Linux Filesystem Commands Re-Implementation

## Section 1 - Command Description

This project is a basic Node.js program that replicates many Linux commands. I implemented these following commands:

- cat - Shows the contents of a file.
- wc - Counts the number of lines in a file. 
- head - Shows the first lines of a file.
- tail - Shows the last lines of a file.
- grep - Searches for the word in a file.
- enhancedGrep - my fancy command that merges grep and wc together.

The **enhancedGrep** command will search for a word in a file, and show the matching lines and shows the total number of matches.

### How to run

Open the terminal and run the command with Node.js.

Example:

```bash
node app.js cat sample.txt
node app.js wc sample.txt
node app.js head sample.txt
node app.js tail sample.txt
node app.js grep sample.txt Apple
node app.js enhancedGrep sample.txt Apple
```

## Section 2 - AI Assisted Programming 

I used AI to better understand how Linux commands function and how to construct them in Node.js. AI described how each command works, what input it expects, and what the output should be.

I still needed to think on how bringing everything together. I reviewed each command myself, corrected any errors in my code, and ensured that each command worked well. I made changes to the line counting and error handling.

One thing AI noticed to me was that my 'wc' command counted an extra blank line because the file ended with a newline. I changed the code to ignore blank lines and return the correct line count.
