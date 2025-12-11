# Contributing Guide

Thank you for investing your time in contributing to this project!

Read our [Code of Conduct](https://www.contributor-covenant.org/version/2/0/code_of_conduct/)
to keep our community approachable and respectable.

In this guide you will get an overview of the contribution workflow from opening an issue,
creating a PR, reviewing, and merging the PR.

## New Contributor Guide

To get an overview of the project, read the [README](README.md). Here are some resources
to help you get started with open source contributions:

- [Finding ways to contribute to open source on GitHub](https://docs.github.com/en/get-started/exploring-projects-on-github/finding-ways-to-contribute-to-open-source-on-github)
- [Set up Git](https://docs.github.com/en/get-started/quickstart/set-up-git)
- [GitHub flow](https://docs.github.com/en/get-started/quickstart/github-flow)
- [Collaborating with pull requests](https://docs.github.com/en/github/collaborating-with-pull-requests)

## Getting Started

### Issues

#### Create a New Issue

If you spot a problem with this project, search if an issue already exists.
If a related issue doesn't exist, you can open a new issue.

#### Solve an Issue

Scan through our existing issues to find one that interests you.
You can narrow down the search using `labels` as filters.
If you find an issue to work on, you are welcome to open a PR with a fix.

### Make Changes

#### Make Changes Locally

1. Fork the repository
2. Clone your fork
3. Create a working branch and start with your changes!

```bash
git checkout -b feature/my-new-feature
```

### Commit Your Changes

Commit your changes once you are happy with them. Make sure to:

- Write clear, descriptive commit messages
- Follow conventional commit format: `type(scope): description`
- Keep commits focused and atomic

Example:
```bash
git commit -m "feat: add new user dashboard component"
```

### Pull Request

When you're finished with the changes:

1. Push your branch to your fork
2. Create a pull request to the main repository
3. Fill in the PR template with relevant information
4. Link any related issues
5. Enable the checkbox to allow maintainer edits

### Your PR is Merged!

Congratulations! 🎉 The team thanks you for your contribution.

## Development Guidelines

### Code Style

- Follow the existing code style
- Run linting before committing: `make lint-next`
- Format your code: `make format`

### Testing

- Write tests for new features
- Ensure all tests pass: `make test-unit-all`
- Run E2E tests if applicable: `make test-e2e`

### Documentation

- Update documentation for significant changes
- Add comments for complex logic
- Update README if adding new features or changing setup

## Questions?

Feel free to open an issue for any questions or clarifications needed.
