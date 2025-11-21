# Contributing to Trengo Client Exporter

First off, thank you for considering contributing to Trengo Client Exporter! It's people like you that make this tool better for everyone.

## Code of Conduct

This project and everyone participating in it is governed by respect and professionalism. By participating, you are expected to uphold this standard.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

* **Use a clear and descriptive title**
* **Describe the exact steps to reproduce the problem**
* **Provide specific examples** (screenshots, code samples)
* **Describe the behavior you observed** and what you expected
* **Include browser/OS information**

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

* **Clear and descriptive title**
* **Step-by-step description** of the suggested enhancement
* **Specific examples** to demonstrate the steps
* **Explanation of why** this enhancement would be useful

### Pull Requests

* Fill in the required template
* Follow the JavaScript style guide (ES6+)
* Include JSDoc comments for new functions/methods
* Update documentation (README.md) if needed
* Test your changes in multiple browsers
* Ensure accessibility standards are maintained

## Styleguides

### Git Commit Messages

* Use the present tense ("Add feature" not "Added feature")
* Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
* Limit the first line to 72 characters or less
* Reference issues and pull requests after the first line

Examples:
```
feat: Add dark mode toggle
fix: Resolve CSV export encoding issue
docs: Update installation instructions
style: Format code according to style guide
refactor: Simplify token validation logic
test: Add unit tests for CSV conversion
```

### JavaScript Style Guide

* Use ES6+ features (classes, arrow functions, template literals)
* Use 2 spaces for indentation
* Use semicolons
* Use meaningful variable and function names
* Add JSDoc comments for public methods
* Use `const` by default, `let` when reassignment is needed
* Avoid `var`
* Keep functions small and focused
* Handle errors gracefully with try-catch

Example:
```javascript
/**
 * Convert JSON data to CSV format
 * @param {Array<Object>} jsonData - Array of objects to convert
 * @returns {string} CSV formatted string
 * @throws {Error} If jsonData is empty or invalid
 */
convertToCSV(jsonData) {
  if (!jsonData || jsonData.length === 0) {
    throw new Error('No data to export');
  }
  // Implementation...
}
```

### CSS Style Guide

* Use CSS custom properties for theming
* Follow BEM naming convention for custom classes
* Group related properties together
* Use shorthand properties where appropriate
* Maintain mobile-first responsive design
* Comment complex selectors

### HTML Style Guide

* Use semantic HTML5 elements
* Include proper ARIA labels for accessibility
* Use descriptive IDs and classes
* Maintain proper indentation (2 spaces)
* Include meta tags for SEO and social sharing

## Development Setup

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/trengo-export.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test in multiple browsers
6. Commit your changes: `git commit -m 'feat: Add some feature'`
7. Push to the branch: `git push origin feature/your-feature-name`
8. Submit a pull request

## Testing

While this project doesn't currently have automated tests, please manually test:

* Export functionality with different data sets
* UI responsiveness on different screen sizes
* Error handling (invalid token, network errors, etc.)
* Browser compatibility (Chrome, Firefox, Safari, Edge)
* Accessibility with screen readers

## Questions?

Feel free to open an issue with your question or reach out to the maintainers.

Thank you for contributing! 🎉


