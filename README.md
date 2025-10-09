# Swarm Community Platform

## Running the Project Locally

This project requires a local web server to run properly due to ES6 module imports and Firebase integration.

### Option 1: Using Python (Recommended)
```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

### Option 2: Using Node.js
```bash
# Install http-server globally (one-time)
npm install -g http-server

# Run the server
http-server -p 8000
```

### Option 3: Using PHP
```bash
php -S localhost:8000
```

## Accessing the Application

After starting the server, open your browser and navigate to:

- **Landing Page**: http://localhost:8000/Landing/index.html
- **Sign In**: http://localhost:8000/Login%20Page/Sign_in.html
- **Sign Up**: http://localhost:8000/Login%20Page/Sign_up.html
- **Community Template**: http://localhost:8000/Community/Home/Template.html

## Project Structure

```
Landing page/
├── Landing/          # Landing page files
├── Login Page/       # Authentication pages (Sign in/Sign up)
├── Community/        # Community features
│   ├── Home/        # Community home and template
│   └── Academy/     # Academy section
├── Pricing/         # Pricing page
└── firebase.js      # Firebase configuration
```

## Notes

- The project uses Firebase for authentication
- ES6 modules require a web server (file:// protocol won't work)
- After signing in, you'll be redirected to the Community Template page
