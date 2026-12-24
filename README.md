# Turbex Documentation

Turbex Documentation is a modern, responsive documentation website for learning and exploring Turbex concepts. It presents practical examples, syntax references, implementation patterns, and use cases in an organized, easy-to-navigate interface.

The site includes public Home and About pages, plus Appwrite-protected Documentation pages. Documentation access requires users to log in or create an account.

## Features

- Searchable documentation pages
- Responsive desktop and mobile layout
- Dark and light themes
- Reading progress tracking
- Automatic table of contents
- Code syntax highlighting and copy actions
- Built-in documentation search
- Locally persisted user preferences
- Public Home and About pages
- Appwrite login and sign-up
- Authentication-protected documentation

## Technology Stack

- React 19
- Vite 7
- Marked
- JavaScript and CSS
- Appwrite

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

```bash
npm install
```

### Development

Start the local development server:

```bash
npm run dev
```

### Production Build

Create an optimized production build:

```bash
npm run build
```

The generated production files are available in the `dist` directory.

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
.
├── src/
│   ├── App.jsx          # Main application layout and behavior
│   ├── Hero.jsx         # Landing-page hero component
│   ├── content.md       # Documentation source content
│   ├── config/
│   │   └── appwrite.js  # Appwrite client configuration
│   ├── highlight.js     # Code highlighting utilities
│   ├── main.jsx         # React entry point
│   ├── pages.js         # Documentation page parsing
│   ├── style.css        # Application styles
│   └── typing.js        # Code typing behavior
├── index.html           # HTML entry point
├── package.json         # Project scripts and dependencies
└── vite.config.js       # Vite configuration
```

## Appwrite Configuration

Copy `.env.example` to `.env` and add the project values:

```text
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_appwrite_project_id
```

Enable Email/Password authentication in the Appwrite project and add the deployed website URL to its allowed platforms. `.env` is ignored by Git.

## Deployment

This project can be deployed to Netlify by connecting it to the GitHub repository and using:

- Build command: `npm run build`
- Publish directory: `dist`

Netlify can also deploy the existing production build directly.

## Contributing

Contributions are welcome. Please create a feature branch, make your changes, and submit a pull request with a clear description of the update.

## License

License information has not yet been added for this project.
