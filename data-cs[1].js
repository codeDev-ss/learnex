// Computer Science topics

T({
  id: 'python', s: 'cs', t: 'Python Programming', i: '🐍',
  d: 'The friendliest first language: from your first program to real projects.',
  L: [
    ['Install Python and run your first program', 'Variables, numbers and strings', 'Input, output and f-strings', 'If / else conditions'],
    ['Loops: for and while', 'Lists, tuples, dictionaries and sets', 'Functions and parameters', 'Reading and writing files'],
    ['Object-oriented programming: classes', 'Error handling with try / except', 'Modules, pip and virtual environments', 'List comprehensions and lambdas'],
    ['Decorators and generators', 'Testing with pytest', 'APIs and web requests', 'Data analysis with pandas']
  ],
  Q: [
    ['What does print(type(3.5)) show?', ['<class \'int\'>', '<class \'float\'>', '<class \'str\'>', '<class \'number\'>'], 1, '3.5 has a decimal point, so it is a float.'],
    ['Which of these creates a list?', ['{1, 2, 3}', '(1, 2, 3)', '[1, 2, 3]', '<1, 2, 3>'], 2, 'Square brackets create a list. Curly braces make a set and round brackets make a tuple.'],
    ['What is len("hello")?', ['4', '5', '6', 'an error'], 1, 'The string has 5 characters.'],
    ['Which keyword defines a function in Python?', ['func', 'function', 'def', 'lambda only'], 2, 'Functions start with def.']
  ],
  E: [
    ['Print the even numbers from 1 to 10.', 'Use range(2, 11, 2).', 'for n in range(2, 11, 2):\n    print(n)', true],
    ['Write is_palindrome(word) that returns True if a word reads the same backwards.', 'Compare the word with word[::-1].', 'def is_palindrome(word):\n    return word == word[::-1]', true],
    ['Count how many times each word appears in "the cat and the hat".', 'Use a dictionary.', 'counts = {}\nfor w in "the cat and the hat".split():\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)', true]
  ],
  P: {
    t: 'Command-Line Expense Tracker',
    d: 'Build a real app that stores your expenses in a file, so the data is still there next time you run it.',
    lang: 'python',
    code: String.raw`import json
import os

FILE = "expenses.json"

def load():
    if os.path.exists(FILE):
        with open(FILE) as f:
            return json.load(f)
    return []

def save(items):
    with open(FILE, "w") as f:
        json.dump(items, f, indent=2)

def add(items):
    name = input("What did you buy? ")
    amount = float(input("How much? "))
    items.append({"name": name, "amount": amount})
    save(items)

def show(items):
    total = 0
    for i, item in enumerate(items, 1):
        print(f"{i}. {item['name']:<20} {item['amount']:>8.2f}")
        total += item["amount"]
    print("Total:", round(total, 2))

items = load()
while True:
    choice = input("\n(a)dd, (s)how, (q)uit: ").lower()
    if choice == "a":
        add(items)
    elif choice == "s":
        show(items)
    elif choice == "q":
        break
`,
    steps: [
      'Install Python from python.org and a free editor such as VS Code.',
      'Create a file named tracker.py and paste in the starter code.',
      'Run it with: python tracker.py (or python3 tracker.py).',
      'Add three expenses, quit, run it again and press s. They should still be there!',
      'Add a "delete" option that removes an expense by its number.',
      'Add a category to each expense and a menu option that shows totals per category.',
      'Upload tracker.py to your GitHub repo and write a README that explains how to run it.'
    ],
    more: ['Handle bad input (for example typing letters for the amount) with try / except.', 'Export the expenses to a CSV file that opens in Excel.']
  }
});

T({
  id: 'web', s: 'cs', t: 'JavaScript and Web Development', i: '🌐',
  d: 'Build real websites: HTML for structure, CSS for style, JavaScript for behaviour.',
  L: [
    ['How the web works: browser, server, HTML', 'HTML tags, links, images and forms', 'CSS basics: colours, fonts, the box model'],
    ['Flexbox and responsive layouts', 'JavaScript variables, functions and conditions', 'Arrays, objects and loops', 'The DOM: changing the page with JavaScript'],
    ['Events: clicks, typing, forms', 'Fetching data from APIs (fetch and async/await)', 'localStorage and saving data', 'Git and publishing with GitHub Pages'],
    ['A framework: React basics', 'Node.js and Express servers', 'Accessibility and performance', 'Testing and deploying a full-stack app']
  ],
  Q: [
    ['Which language adds behaviour and interactivity to a web page?', ['HTML', 'CSS', 'JavaScript', 'SQL'], 2, 'HTML is structure, CSS is style, JavaScript is behaviour.'],
    ['Which CSS property changes the text colour?', ['font-style', 'color', 'background', 'text-size'], 1, 'The color property sets the text colour.'],
    ['What does document.getElementById("x") return?', ['A page title', 'The HTML element with id "x"', 'A CSS file', 'A cookie'], 1, 'It finds one element on the page by its id.'],
    ['What is the result of "5" + 3 in JavaScript?', ['8', '"53"', 'NaN', 'an error'], 1, 'When one value is a string, + joins them: "53".']
  ],
  E: [
    ['Write a JavaScript function double(n) that returns n times 2, then print double(21).', 'Use the function keyword or an arrow function.', 'function double(n) {\n  return n * 2;\n}\nconsole.log(double(21)); // 42', true],
    ['Given [3, 8, 1, 9], print only the numbers bigger than 2.', 'Use filter.', 'const nums = [3, 8, 1, 9];\nconsole.log(nums.filter(n => n > 2)); // [3, 8, 9]', true],
    ['Make a button that changes a heading\'s text when clicked.', 'addEventListener on the button.', 'document.getElementById("btn").addEventListener("click", () => {\n  document.getElementById("title").textContent = "Clicked!";\n});', true]
  ],
  play: String.raw`// Try JavaScript right here! Edit the code and press Run.
function fizzbuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
  }
}
fizzbuzz(15);
`,
  P: {
    t: 'Build a To-Do List Web App',
    d: 'Create a real web app with HTML, CSS and JavaScript. Open it in your browser and share it with GitHub Pages.',
    lang: 'html',
    code: String.raw`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>My To-Do List</title>
  <style>
    body { font-family: sans-serif; max-width: 420px; margin: 40px auto; }
    li { cursor: pointer; padding: 6px 0; }
    li.done { text-decoration: line-through; color: gray; }
  </style>
</head>
<body>
  <h1>My To-Do List</h1>
  <input id="task" placeholder="New task" />
  <button id="add">Add</button>
  <ul id="list"></ul>

  <script>
    const input = document.getElementById("task");
    const list = document.getElementById("list");

    document.getElementById("add").addEventListener("click", () => {
      if (input.value.trim() === "") return;
      const li = document.createElement("li");
      li.textContent = input.value;
      li.addEventListener("click", () => li.classList.toggle("done"));
      list.appendChild(li);
      input.value = "";
    });
  </script>
</body>
</html>
`,
    steps: [
      'Create a new folder called todo-app and a file inside it named index.html.',
      'Paste in the starter code and double-click the file to open it in your browser.',
      'Add three tasks and click one to cross it out.',
      'Style it: change colours, fonts and add a gradient background in the <style> block.',
      'Add a delete button to each task (create a button element inside the li).',
      'Save the tasks with localStorage so they survive a page refresh.',
      'Upload it to a new GitHub repo and turn on GitHub Pages to get a live link.'
    ],
    more: ['Add due dates and sort tasks by date.', 'Add a filter: All / Active / Completed.']
  }
});

T({
  id: 'dsa', s: 'cs', t: 'Data Structures and Algorithms', i: '🧩',
  d: 'Think like an engineer: arrays, trees, graphs, sorting, recursion and dynamic programming.',
  L: [
    ['Big-O notation: time and space', 'Arrays and strings', 'Basic searching and sorting (linear search, bubble sort)'],
    ['Linked lists', 'Stacks and queues', 'Hash maps and sets', 'Binary search'],
    ['Recursion and backtracking', 'Trees and binary search trees', 'Merge sort and quick sort', 'Heaps and priority queues'],
    ['Graphs: BFS and DFS', 'Dynamic programming', 'Greedy algorithms', 'Shortest paths (Dijkstra)']
  ],
  Q: [
    ['What is the time complexity of binary search on a sorted array?', ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], 1, 'Each step halves the search range.'],
    ['Which data structure follows last-in, first-out (LIFO)?', ['Queue', 'Stack', 'Heap', 'Graph'], 1, 'A stack removes the most recently added item first.'],
    ['What is the average lookup time in a hash table?', ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'], 0, 'A good hash function gives constant-time lookups on average.'],
    ['Which sorting algorithm is O(n log n) even in the worst case?', ['Bubble sort', 'Insertion sort', 'Merge sort', 'Quick sort with a bad pivot'], 2, 'Merge sort always splits in half and merges in linear time.']
  ],
  E: [
    ['Two Sum: return the indices of two numbers in a list that add up to a target.', 'Store the numbers you have seen in a dictionary.', 'def two_sum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return [seen[target - n], i]\n        seen[n] = i', true],
    ['Check whether the brackets in a string like "({[]})" are balanced.', 'Use a stack.', 'def balanced(s):\n    pairs = {")": "(", "]": "[", "}": "{"}\n    stack = []\n    for ch in s:\n        if ch in "([{":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack', true],
    ['Compute the nth Fibonacci number efficiently.', 'Keep only the last two values instead of recomputing.', 'def fib(n):\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a', true]
  ],
  P: {
    t: 'Maze Solver with Breadth-First Search',
    d: 'Find the shortest path through a maze, the same idea behind GPS navigation and game AI.',
    lang: 'python',
    code: String.raw`from collections import deque

grid = [
    "S.#.....",
    ".##.###.",
    "....#...",
    ".####.#.",
    "......#E",
]

def find(ch):
    for r, row in enumerate(grid):
        if ch in row:
            return (r, row.index(ch))

start, end = find("S"), find("E")
queue = deque([(start, [start])])
seen = {start}

while queue:
    (r, c), path = queue.popleft()
    if (r, c) == end:
        print("Shortest path length:", len(path) - 1)
        print("Path:", path)
        break
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nr, nc = r + dr, c + dc
        if (0 <= nr < len(grid) and 0 <= nc < len(grid[0])
                and grid[nr][nc] != "#" and (nr, nc) not in seen):
            seen.add((nr, nc))
            queue.append(((nr, nc), path + [(nr, nc)]))
else:
    print("No path found")
`,
    steps: [
      'Run the starter code and read the path it prints.',
      'Change the maze: add walls so there is exactly one way through.',
      'Block every route and check that it prints "No path found".',
      'Print the maze with the path drawn using "*" characters.',
      'Write a depth-first version using a stack. Is its path always the shortest?',
      'Time both versions on a large maze (for example 200 × 200).'
    ],
    more: ['Add diagonal moves.', 'Implement A* search using a heap and a distance guess.']
  }
});

T({
  id: 'sql', s: 'cs', t: 'Databases and SQL', i: '🗄️',
  d: 'Store, query and design data like the pros.',
  L: [
    ['What is a database? Tables, rows, columns', 'SELECT, WHERE and ORDER BY', 'INSERT, UPDATE and DELETE'],
    ['Aggregate functions: COUNT, SUM, AVG', 'GROUP BY and HAVING', 'Primary and foreign keys', 'JOINs (INNER and LEFT)'],
    ['Database design and normalization', 'Subqueries and CTEs', 'Indexes and query performance'],
    ['Window functions', 'Transactions and ACID', 'SQL vs NoSQL', 'Using SQL from Python (sqlite3)']
  ],
  Q: [
    ['Which clause filters rows BEFORE grouping?', ['HAVING', 'WHERE', 'ORDER BY', 'LIMIT'], 1, 'WHERE filters rows; HAVING filters groups afterwards.'],
    ['Which JOIN keeps all rows from the left table?', ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'SELF JOIN only'], 1, 'LEFT JOIN keeps unmatched left rows and fills the right side with NULL.'],
    ['What is a foreign key?', ['A column that uniquely identifies a row in its own table', 'A column that references the primary key of another table', 'An index that speeds up every query', 'An encrypted column'], 1, 'Foreign keys link tables together.'],
    ['What does SELECT COUNT(*) FROM students return?', ['All student names', 'The number of rows', 'The first row', 'The average age'], 1, 'COUNT(*) counts rows.']
  ],
  E: [
    ['Get the names of students older than 18, sorted by name.', 'SELECT ... FROM ... WHERE ... ORDER BY.', 'SELECT name FROM students WHERE age > 18 ORDER BY name;', true],
    ['Count students per city and show only cities with 3 or more students.', 'GROUP BY city, then HAVING.', 'SELECT city, COUNT(*) AS n\nFROM students\nGROUP BY city\nHAVING COUNT(*) >= 3;', true],
    ['List each order with the customer\'s name (orders has customer_id; customers has id and name).', 'JOIN on the keys.', 'SELECT o.id, c.name\nFROM orders o\nJOIN customers c ON o.customer_id = c.id;', true]
  ],
  P: {
    t: 'Library Database with SQLite and Python',
    d: 'Create a real database file, insert data and query it from Python. No server needed.',
    lang: 'python',
    code: String.raw`import sqlite3

con = sqlite3.connect("library.db")
cur = con.cursor()

cur.execute("""CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY,
    title TEXT,
    author TEXT,
    year INTEGER
)""")

cur.executemany("INSERT INTO books (title, author, year) VALUES (?, ?, ?)", [
    ("Dune", "Frank Herbert", 1965),
    ("Neuromancer", "William Gibson", 1984),
    ("Foundation", "Isaac Asimov", 1951),
])
con.commit()

for row in cur.execute("SELECT title, year FROM books WHERE year > 1960 ORDER BY year"):
    print(row)

con.close()
`,
    steps: [
      'Run the starter code. It creates a file called library.db next to your script.',
      'Run it twice and notice duplicate rows. Delete library.db to start fresh.',
      'Add a members table and a loans table with foreign keys to books and members.',
      'Write a query that lists which books each member has borrowed (use JOIN).',
      'Write a query that finds the most borrowed book (GROUP BY and COUNT).',
      'Wrap it in a small menu: add book, list books, borrow book.'
    ],
    more: ['Add an index on year and measure speed with 100,000 rows.', 'Export query results to CSV.']
  }
});

T({
  id: 'git', s: 'cs', t: 'Git and GitHub', i: '🌿',
  d: 'Version control every developer needs: commits, branches, pull requests and automation.',
  L: [
    ['What is version control?', 'Install Git and set your name and email', 'git init, add and commit'],
    ['Branches: create, switch and merge', 'git status, log and diff', 'Remote repos: clone, push and pull'],
    ['Resolving merge conflicts', 'Pull requests and code review', 'git stash, reset and revert', 'The .gitignore file'],
    ['Rebasing and cleaning history', 'GitHub Actions (CI/CD)', 'GitHub Pages and releases', 'Open-source contribution workflow']
  ],
  Q: [
    ['Which command saves a snapshot of staged changes?', ['git push', 'git commit', 'git add', 'git clone'], 1, 'git commit records the staged snapshot in history.'],
    ['Which command copies a remote repository to your computer?', ['git clone', 'git init', 'git merge', 'git stash'], 0, 'git clone downloads the repo and its history.'],
    ['What does git add . do?', ['Commits all files', 'Stages all changes in the current folder', 'Pushes to GitHub', 'Deletes untracked files'], 1, 'It stages changes so they will be included in the next commit.'],
    ['A merge conflict happens when...', ['the internet is down', 'two branches change the same lines differently', 'you forget to commit', 'a repo is private'], 1, 'Git cannot decide which version to keep, so you choose.']
  ],
  E: [
    ['Create a repo, add a file hello.txt and make your first commit.', 'git init, git add, git commit -m.', 'git init\necho hi > hello.txt\ngit add hello.txt\ngit commit -m "first commit"', true],
    ['Create a branch called feature, then merge it into main.', 'git switch -c, then git merge.', 'git switch -c feature\n# make changes and commit them\ngit switch main\ngit merge feature', true],
    ['Undo your last commit but keep the changes in your files.', 'git reset with a soft flag.', 'git reset --soft HEAD~1', true]
  ],
  P: {
    t: 'Practice Repo: Branches, Merge and a Pull Request',
    d: 'Do the full everyday Git workflow on a throwaway project so it feels natural.',
    lang: 'bash',
    code: String.raw`mkdir git-practice
cd git-practice
git init
git branch -M main
echo "# Git Practice" > README.md
git add README.md
git commit -m "Add README"

git switch -c add-notes
echo "My first note" > notes.txt
git add notes.txt
git commit -m "Add notes file"

git switch main
git merge add-notes
git log --oneline
`,
    steps: [
      'Install Git from git-scm.com and run: git config --global user.name "Your Name"',
      'Then run: git config --global user.email "you@example.com"',
      'Open a terminal and run the commands above one at a time. Read what each prints.',
      'Create a GitHub repo called git-practice and connect it with: git remote add origin <url>',
      'Push with: git push -u origin main',
      'Make a new branch, change README.md, push it and open a Pull Request on GitHub.',
      'Merge the Pull Request on GitHub and run git pull to bring it back to your computer.',
      'On purpose, edit the same line on two branches and practise resolving the merge conflict.'
    ],
    more: ['Add a .gitignore file.', 'Set up a GitHub Action that runs a simple test on every push.']
  }
});

T({
  id: 'os', s: 'cs', t: 'Operating Systems', i: '🖥️',
  d: 'Processes, memory, scheduling, files and concurrency: what happens under the hood.',
  L: [
    ['What an OS does: kernel and user space', 'Processes vs programs', 'Files and directories'],
    ['Process scheduling (FCFS, SJF, Round Robin)', 'Threads and concurrency', 'Memory: stack, heap and virtual memory'],
    ['Synchronization: mutexes and semaphores', 'Deadlocks: conditions and prevention', 'Paging and segmentation', 'File systems'],
    ['Page replacement algorithms (FIFO, LRU)', 'I/O and device drivers', 'Linux command line and shell scripting', 'Containers and virtualization']
  ],
  Q: [
    ['Which of these is NOT one of the four conditions for deadlock?', ['Mutual exclusion', 'Hold and wait', 'Preemption', 'Circular wait'], 2, 'The condition is "no preemption". Allowing preemption helps prevent deadlock.'],
    ['Round Robin scheduling gives each process...', ['unlimited CPU time', 'a fixed time slice in turn', 'the shortest job first', 'priority by memory size'], 1, 'Each process runs for a time quantum and then goes to the back of the queue.'],
    ['Virtual memory lets a system...', ['run programs larger than physical RAM by using disk', 'double the CPU speed', 'remove the kernel', 'skip paging'], 0, 'Pages not currently needed can live on disk.'],
    ['Threads differ from processes because threads...', ['share the same address space', 'have no stack', 'cannot run in parallel', 'need separate memory images'], 0, 'Threads of one process share its memory but have their own stacks.']
  ],
  E: [
    ['Three processes arrive at time 0 with burst times 5, 3 and 8 ms (order P1, P2, P3). What is the average waiting time under FCFS?', 'Waiting times are 0, 5 and 8.', '(0 + 5 + 8) / 3 ≈ 4.33 ms'],
    ['Reference string 1, 2, 3, 1, 4 with 3 frames and FIFO replacement: how many page faults?', 'Track the frames step by step.', '4 page faults'],
    ['Linux: write one command that lists files by size, largest first.', 'ls has a size-sort flag.', 'ls -lS', true]
  ],
  P: {
    t: 'Build a Mini Shell in Python',
    d: 'Write your own tiny command line that launches programs, the same job a real shell does.',
    lang: 'python',
    code: String.raw`import subprocess

while True:
    cmd = input("mini-shell> ").strip()
    if cmd in ("exit", "quit"):
        break
    if not cmd:
        continue
    try:
        subprocess.run(cmd.split())
    except FileNotFoundError:
        print("Command not found:", cmd.split()[0])
`,
    steps: [
      'Run the starter code and try commands like ls, pwd, echo hello (or dir on Windows).',
      'Add a built-in command "cd" using os.chdir (a real shell must do this itself, why?).',
      'Add a "history" command that prints previous commands.',
      'Support running a command in the background when it ends with &.',
      'Write down which parts of this program use OS system calls.'
    ],
    more: ['Add pipes (ls | grep txt).', 'Add Ctrl+C handling so the shell does not exit.']
  }
});

T({
  id: 'networks', s: 'cs', t: 'Computer Networks', i: '📡',
  d: 'How data travels: IP, TCP, DNS, HTTP and security.',
  L: [
    ['What is a network? LAN, WAN and the internet', 'The OSI and TCP/IP models', 'IP addresses and MAC addresses'],
    ['TCP vs UDP', 'DNS and how a website loads', 'HTTP, HTTPS and status codes', 'Subnetting basics'],
    ['Routing and switching', 'NAT, DHCP and firewalls', 'TLS and encryption', 'Socket programming'],
    ['Network performance: latency and bandwidth', 'CDNs and load balancing', 'Wireshark packet analysis', 'Network security attacks and defences']
  ],
  Q: [
    ['Which OSI layer handles routing using IP addresses?', ['Data Link', 'Network', 'Transport', 'Application'], 1, 'Layer 3, the Network layer, handles logical addressing and routing.'],
    ['Which protocol guarantees ordered, reliable delivery?', ['UDP', 'TCP', 'ICMP', 'ARP'], 1, 'TCP uses acknowledgements and retransmission.'],
    ['DNS translates...', ['IP to MAC', 'domain names to IP addresses', 'HTTP to HTTPS', 'packets to frames'], 1, 'DNS is the internet\'s phone book.'],
    ['What does HTTP status 404 mean?', ['Server error', 'Not found', 'Forbidden', 'OK'], 1, '404 means the requested resource was not found.']
  ],
  E: [
    ['How many usable host addresses are in a /24 network?', '2^(32 − 24) minus the network and broadcast addresses.', '254'],
    ['List, in order, what your browser does to load https://example.com.', 'DNS, then TCP, then TLS, then HTTP.', 'DNS lookup, TCP handshake, TLS handshake, HTTP request and response'],
    ['Which port does HTTPS use by default?', 'Well-known ports.', '443']
  ],
  P: {
    t: 'Echo Server and Client with Python Sockets',
    d: 'Send real messages between two programs over the network.',
    lang: 'python',
    code: String.raw`# ---------- server.py ----------
import socket

server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
server.bind(("127.0.0.1", 5000))
server.listen()
print("Server listening on port 5000...")

conn, addr = server.accept()
print("Connected by", addr)
while True:
    data = conn.recv(1024)
    if not data:
        break
    conn.sendall(b"Echo: " + data)
conn.close()


# ---------- client.py ----------
import socket

client = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
client.connect(("127.0.0.1", 5000))
client.sendall(b"Hello network!")
print(client.recv(1024).decode())
client.close()
`,
    steps: [
      'Create two files, server.py and client.py, using the two halves above.',
      'Open two terminal windows. Run server.py in the first.',
      'Run client.py in the second. You should see "Echo: Hello network!".',
      'Change the client to ask for a message with input() and send it.',
      'Make the server handle many clients using threading.',
      'Use Wireshark (wireshark.org) to capture the traffic on the loopback interface.'
    ],
    more: ['Turn it into a simple multi-user chat room.', 'Write a tiny HTTP server that returns an HTML page.']
  }
});

T({
  id: 'ml', s: 'cs', t: 'Machine Learning', i: '🤖',
  d: 'Teach computers to learn from data: models, evaluation and neural networks.',
  L: [
    ['What is ML? Supervised vs unsupervised', 'Python, NumPy and pandas refresher', 'Train / test split'],
    ['Linear and logistic regression', 'k-Nearest Neighbors and decision trees', 'Evaluating models: accuracy, precision, recall'],
    ['Overfitting, regularization and cross-validation', 'Feature engineering', 'Clustering (k-means)', 'Ensembles: random forests'],
    ['Neural networks and backpropagation', 'Deep learning with PyTorch or TensorFlow', 'NLP and transformers basics', 'MLOps: deploying a model']
  ],
  Q: [
    ['Predicting house prices is an example of...', ['classification', 'regression', 'clustering', 'reinforcement learning'], 1, 'Regression predicts a continuous number.'],
    ['Overfitting means the model...', ['performs well on training data but poorly on new data', 'is too simple', 'has no data', 'trains too quickly'], 0, 'It memorised the training data instead of learning general patterns.'],
    ['Which technique estimates performance on unseen data?', ['A train / test split', 'Normalization only', 'One-hot encoding', 'Adding more layers'], 0, 'Holding out test data shows how the model behaves on new examples.'],
    ['k-means is an example of...', ['supervised learning', 'unsupervised learning', 'reinforcement learning', 'a neural network'], 1, 'It groups data without using labels.']
  ],
  E: [
    ['Why should you never evaluate a model only on its training data?', 'Think about memorising.', 'Training accuracy hides overfitting. A held-out test set estimates real-world performance.'],
    ['Load the iris dataset and train a decision tree with scikit-learn.', 'Use sklearn.datasets and sklearn.tree.', 'from sklearn.datasets import load_iris\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = load_iris(return_X_y=True)\nmodel = DecisionTreeClassifier().fit(X, y)', true],
    ['A spam filter flags 80 emails and 60 are really spam. There are 100 real spam emails in total. Find precision and recall.', 'Precision = correct flags / all flags. Recall = correct flags / all real spam.', 'Precision 60/80 = 0.75, recall 60/100 = 0.60']
  ],
  P: {
    t: 'Iris Flower Classifier',
    d: 'Train your first machine-learning model that identifies flower species from measurements.',
    lang: 'python',
    code: String.raw`# pip install scikit-learn
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42)

model = KNeighborsClassifier(n_neighbors=3)
model.fit(X_train, y_train)

print("Accuracy:", accuracy_score(y_test, model.predict(X_test)))
print("Prediction for [5.1, 3.5, 1.4, 0.2]:", model.predict([[5.1, 3.5, 1.4, 0.2]]))
`,
    steps: [
      'Install scikit-learn with: pip install scikit-learn',
      'Run the starter code and note the accuracy.',
      'Change n_neighbors to 1, 5 and 15 and record the accuracy each time.',
      'Swap KNeighborsClassifier for DecisionTreeClassifier and compare.',
      'Print a confusion matrix with sklearn.metrics.confusion_matrix.',
      'Write down which species gets confused most and why that might be.'
    ],
    more: ['Try the wine or breast-cancer datasets from sklearn.datasets.', 'Build a small web form that lets someone type in measurements.']
  }
});
