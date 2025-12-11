# Web Application

A modern Next.js application template with TypeScript, Material-UI, and comprehensive testing setup.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) - React framework for production
- **UI Library**: [Material-UI](https://mui.com/) - React component library
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript
- **GraphQL**: [Apollo Client](https://www.apollographql.com/) - GraphQL client
- **Testing**: 
  - [Jest](https://jestjs.io/) - Unit testing
  - [Playwright](https://playwright.dev/) - E2E testing
  - [Storybook](https://storybook.js.org/) - Component development
- **Styling**: [Emotion](https://emotion.sh/) - CSS-in-JS
- **Form Handling**: [React Hook Form](https://react-hook-form.com/)
- **Internationalization**: [i18next](https://www.i18next.com/)

## Prerequisites

Before running the application, ensure you have:

- **[Node.js](https://nodejs.org/)** (version 20 or higher)
- **[Docker](https://docs.docker.com/engine/install/)** for containerization
- **[Docker Compose](https://docs.docker.com/compose/install/)** for managing multi-container applications

## Getting Started

### Quick Start with Docker

```bash
make start
```

This will:
- Build and start the project inside a Docker container
- Install all necessary dependencies
- Start the development server

Access the application at <http://localhost:3000>

### Local Development (without Docker)

```bash
# Install dependencies
CI=1 make install

# Start development server
CI=1 make start
```

## Available Commands

View all available commands:

```bash
make help
```

### General Commands

```bash
make start          # Start the application
make build          # Build the application
make format         # Format the codebase
make update         # Update dependencies
make install        # Install dependencies
```

### Linting & Formatting

```bash
make lint-next      # Lint with Next.js rules
make lint-tsc       # TypeScript type checking
make lint-md        # Lint markdown files
```

### Testing

```bash
make test-unit-all      # Run all unit tests
make test-unit-client   # Run client unit tests
make test-unit-server   # Run server unit tests
make test-e2e           # Run E2E tests
make test-e2e-ui        # Run E2E tests with UI
make test-visual        # Run visual regression tests
```

### Storybook

```bash
make storybook-start    # Start Storybook
make storybook-build    # Build Storybook
```

### Docker

```bash
make down           # Stop containers
make stop           # Stop Docker
make start-prod     # Start in production mode
make logs           # View logs
make sh             # Access container shell
```

## Project Structure

```
├── pages/              # Next.js pages
├── public/             # Static assets
├── src/
│   ├── components/     # Reusable UI components
│   ├── config/         # Configuration files
│   ├── features/       # Feature modules
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility libraries
│   ├── providers/      # React context providers
│   ├── routes/         # Route definitions
│   ├── shared/         # Shared utilities
│   ├── stores/         # State management
│   ├── test/           # Test files
│   └── types/          # TypeScript type definitions
├── styles/             # Global styles
└── docker/             # Docker configurations
```

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# Add your environment variables here
NEXT_PUBLIC_API_URL=your_api_url
```

## Testing

This project includes comprehensive testing setup:

- **Unit Tests**: Jest + React Testing Library
- **E2E Tests**: Playwright
- **Visual Tests**: Playwright visual regression
- **Component Tests**: Storybook
- **Memory Leak Tests**: Memlab
- **Load Tests**: K6

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the Creative Commons Zero v1.0 Universal license.
See [LICENSE](LICENSE) for details.
