const express = require('express');
const path = require('path');
const connectDB = require('./db'); // Import database connection function
const User = require('./models/User'); // Import the User model

const app = express();

// Connect to MongoDB
connectDB();

// Middleware to parse JSON and URL-encoded form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the "public" folder
app.use('/public', express.static(path.join(__dirname, 'public')));

// Route for the home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/uploads/home.html'));
});

// Route for reading blogs
app.get('/readblog', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/uploads/readblog.html'));
});

// Route for the registration page
app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/uploads/register.html'));
});

// Route for the login page
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/uploads/login.html'));
});

app.get('/blog', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/uploads/blog.html'));
});


// Route for the payment page
app.get('/pay', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/uploads/pay.html'));
});


app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/uploads/dashboard.html'));
});



// API Route to register a new user
app.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if the user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create a new user
        const newUser = new User({
            name,
            email,
            password, // In a real-world app, you should hash the password before saving it
        });

        // Save the user to the database
        await newUser.save();
    } catch (err) {
        console.error('Error registering user:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// API Route to log in a user
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find the user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Check if the password matches (plain text for now; hash in production)
        if (user.password !== password) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        res.json({ message: 'Login successful' });
 
       
    } catch (err) {
        console.error('Error logging in user:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});    

// Start the server
const PORT = 7000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
