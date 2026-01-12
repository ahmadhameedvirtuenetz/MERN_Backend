# MERN Backend Documentation

A modern, full-featured documentation site for MERN Stack backend development with an admin panel for managing content.

![MERN Docs](https://img.shields.io/badge/MERN-Documentation-green)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green)

## Features

- 📚 **Comprehensive Documentation** - Node.js, Express.js, MongoDB, Authentication, API Development, Deployment
- 🎨 **Beautiful Dark UI** - Modern, responsive design with syntax highlighting
- 📝 **Markdown Support** - Write documentation in Markdown with code highlighting
- 🔐 **Admin Panel** - Full CRUD operations for documents and categories
- 🚀 **Vercel Ready** - One-click deployment to Vercel
- 📱 **Responsive** - Works on desktop, tablet, and mobile

## Tech Stack

- **Frontend**: Next.js 14, React, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Styling**: Tailwind CSS, Custom CSS
- **Deployment**: Vercel

## Quick Start

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd mern-docs
npm install
```

### 2. Set up MongoDB

1. Create a free cluster at [MongoDB Atlas](https://mongodb.com/atlas)
2. Create a database user with read/write access
3. Whitelist your IP address (or `0.0.0.0/0` for development)
4. Get your connection string

### 3. Configure Environment Variables

Create a `.env.local` file:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mern-docs?retryWrites=true&w=majority
NEXTAUTH_SECRET=your-super-secret-key-minimum-32-characters
NEXTAUTH_URL=http://localhost:3000
```

### 4. Seed the Database

Start the development server and seed the database:

```bash
npm run dev
```

Then visit `http://localhost:3000/admin` and click "Seed Database" to populate with sample content.

### 5. Start Developing

The site will be available at `http://localhost:3000`

## Project Structure

```
mern-docs/
├── app/
│   ├── admin/           # Admin panel pages
│   │   ├── docs/        # Document management
│   │   ├── categories/  # Category management
│   │   └── settings/    # Site settings
│   ├── api/             # API routes
│   │   ├── docs/        # Document CRUD
│   │   ├── categories/  # Category CRUD
│   │   └── seed/        # Database seeding
│   ├── docs/            # Public documentation pages
│   └── page.js          # Homepage
├── components/          # React components
├── lib/                 # Utilities
├── models/              # Mongoose models
└── public/              # Static files
```

## Deployment to Vercel

### Option 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/mern-docs)

### Option 2: Manual Deploy

1. Push your code to GitHub

2. Import your repository in [Vercel](https://vercel.com/new)

3. Add environment variables in Vercel:
   - `MONGODB_URI` - Your MongoDB connection string
   - `NEXTAUTH_SECRET` - A secure random string (min 32 chars)
   - `NEXTAUTH_URL` - Your production URL (e.g., `https://your-app.vercel.app`)

4. Deploy!

## Admin Panel Usage

### Accessing Admin Panel

Navigate to `/admin` to access the admin panel.

### Managing Documents

1. Go to **Documents** in the sidebar
2. Click **New Document** to create
3. Fill in:
   - **Title** - Document title
   - **Category** - Select from existing categories
   - **Content** - Write in Markdown
   - **Excerpt** - Brief description
4. Toggle **Published** to make it visible
5. Click **Save Document**

### Managing Categories

1. Go to **Categories** in the sidebar
2. Click **New Category**
3. Fill in:
   - **Name** - Category name
   - **Description** - Brief description
   - **Order** - Display order (lower = first)
4. Save the category

### Seeding Sample Data

1. Go to **Settings** in the sidebar
2. Click **Seed Database**
3. This will populate the database with comprehensive MERN stack documentation

## Documentation Content

The seed data includes comprehensive documentation for:

### Node.js
- Introduction to Node.js
- Modules and CommonJS
- Async Programming

### Express.js
- Getting Started
- Middleware
- Routing

### MongoDB
- Introduction to MongoDB
- Mongoose ODM

### Authentication
- Authentication Introduction
- JWT Implementation

### API Development
- REST API Principles

### Deployment
- Deployment Introduction

## Customization

### Changing Colors

Edit the CSS variables in `app/globals.css`:

```css
:root {
  --accent: #22c55e;        /* Primary green */
  --accent-hover: #16a34a;  /* Darker green */
  --bg-primary: #0a0a0b;    /* Background */
}
```

### Adding Categories

Add new categories via the admin panel or directly in the seed file at `app/api/seed/route.js`.

### Modifying Navigation

Edit `components/Sidebar.js` to customize the sidebar navigation.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/docs` | Get all documents |
| POST | `/api/docs` | Create document |
| GET | `/api/docs/:id` | Get single document |
| PUT | `/api/docs/:id` | Update document |
| DELETE | `/api/docs/:id` | Delete document |
| GET | `/api/categories` | Get all categories |
| POST | `/api/categories` | Create category |
| GET | `/api/categories/:id` | Get single category |
| PUT | `/api/categories/:id` | Update category |
| DELETE | `/api/categories/:id` | Delete category |
| POST | `/api/seed` | Seed database |

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - feel free to use this project for your own documentation needs.

## Support

If you found this helpful, please give it a ⭐ on GitHub!
