# Technical Documentation

## Overview

Trengo Client Exporter is a client-side web application built with modern JavaScript (ES6+) that exports contact data from the Trengo API to CSV format.

## Architecture

### Application Flow

```
User Input (Token) → Validation → API Requests → Data Collection → CSV Conversion → File Download
```

### Class Structure

#### `TrengoExporter` (Main Application Class)

**Properties:**
- `clients` (Array): Stores collected contact data
- `isExporting` (Boolean): Tracks export state
- `API_BASE_URL` (String): Base URL for Trengo API
- `RATE_LIMIT_DELAY` (Number): Delay between API requests (ms)

**Methods:**

| Method | Purpose | Returns |
|--------|---------|---------|
| `initializeEventListeners()` | Sets up DOM event listeners | void |
| `validateToken()` | Validates API token format | Boolean |
| `handleExport()` | Orchestrates export process | Promise |
| `fetchAllClients(token, url)` | Recursively fetches paginated data | Promise |
| `convertToCSV(jsonData)` | Converts JSON to CSV format | String |
| `downloadCSV(csvData, fileName)` | Triggers file download | void |
| `setExportingState(isExporting)` | Updates UI state | void |
| `showError(element, message)` | Displays error messages | void |
| `handleExportError(error)` | Handles and displays errors | void |

## API Integration

### Endpoint

```
GET https://app.trengo.eu/api/v2/contacts
```

### Authentication

Bearer token authentication via Authorization header:

```javascript
headers: {
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json'
}
```

### Pagination

The API uses cursor-based pagination with the following structure:

```json
{
  "data": [...],           // Array of contact objects
  "links": {
    "next": "...",        // URL for next page
    "prev": "..."         // URL for previous page
  },
  "meta": {
    "current_page": 1,    // Current page number
    "last_page": 10,      // Total pages
    "total": 500          // Total contacts
  }
}
```

### Rate Limiting

- **Delay**: 1500ms between requests
- **Implementation**: `await this.delay(this.RATE_LIMIT_DELAY)`
- **Purpose**: Prevent API rate limit errors

## Data Processing

### CSV Conversion Algorithm

1. **Extract Headers**: Get keys from first data object
2. **Escape Values**: Handle commas and quotes in data
3. **Build Rows**: Convert each object to CSV row
4. **Join Output**: Combine with newlines

#### Special Character Handling

```javascript
// Values with commas or quotes are wrapped in quotes
// Internal quotes are escaped by doubling
"John, Doe"     → "\"John, Doe\""
"Jane "Jay" Doe" → "\"Jane \"\"Jay\"\" Doe\""
```

### Download Implementation

Uses Blob API and temporary anchor element:

```javascript
const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
const url = URL.createObjectURL(blob);
// ... create link, click, cleanup
URL.revokeObjectURL(url); // Prevent memory leaks
```

## UI/UX Design Patterns

### Responsive Breakpoints

| Breakpoint | Width | Changes |
|------------|-------|---------|
| Mobile | < 576px | Single column, reduced spacing |
| Tablet | 576px - 768px | Optimized touch targets |
| Desktop | > 768px | Full layout, hover effects |

### State Management

**Export States:**
1. **Idle**: Default state, button enabled
2. **Validating**: Token validation in progress
3. **Exporting**: API requests in progress
4. **Success**: Export completed successfully
5. **Error**: Export failed with error message

### User Feedback

- **Progress Indicator**: Real-time page count and total
- **Button States**: Visual feedback (disabled, loading spinner)
- **Alerts**: Success/error notifications with auto-dismiss
- **Form Validation**: Inline error messages

## Security Considerations

### Client-Side Security

1. **Token Handling**
   - Never stored (not in localStorage, cookies, or sessionStorage)
   - Only held in memory during active session
   - Cleared after use

2. **XSS Prevention**
   - Input sanitization via browser's built-in mechanisms
   - No `eval()` or `innerHTML` with user data
   - Content Security Policy compatible

3. **HTTPS Requirement**
   - API requires secure connection
   - Prevents token interception

### Data Privacy

- **No Analytics**: No tracking or third-party scripts
- **No Server**: Entirely client-side processing
- **No Logging**: No data sent to external services

## Performance Optimization

### Techniques Used

1. **Lazy Loading**: CDN resources loaded asynchronously
2. **Minimal Dependencies**: Bootstrap only (no jQuery)
3. **Efficient DOM Updates**: Batch updates, minimize reflows
4. **Memory Management**: Cleanup of object URLs
5. **Throttling**: Rate-limited API requests

### Performance Metrics

| Metric | Target | Actual |
|--------|--------|--------|
| Initial Load | < 2s | ~1s |
| Time to Interactive | < 3s | ~2s |
| Total Bundle Size | < 100KB | ~50KB |
| Lighthouse Score | > 90 | 95+ |

## Error Handling

### Error Types and Handling

```javascript
// HTTP Status Codes
401 → "Invalid access token"
403 → "Access forbidden"
404 → "API endpoint not found"
500 → "Server error"

// Application Errors
Empty Data → "No clients found to export"
Invalid Token → "Access token appears to be invalid"
Network Error → "Network error occurred"
```

### Error Recovery

- User-friendly error messages
- Automatic UI state reset
- Option to retry
- Detailed console logging for debugging

## Browser Compatibility

### Required Features

- **Fetch API**: Modern HTTP requests
- **ES6 Classes**: Object-oriented structure
- **Async/Await**: Asynchronous flow control
- **Template Literals**: String interpolation
- **Arrow Functions**: Concise function syntax
- **Optional Chaining**: Safe property access
- **Spread Operator**: Array/object operations

### Polyfill Options

For older browsers, consider:
- [core-js](https://github.com/zloirock/core-js)
- [babel-polyfill](https://babeljs.io/docs/en/babel-polyfill)

## Testing Guidelines

### Manual Testing Checklist

**Functionality:**
- [ ] Valid token exports successfully
- [ ] Invalid token shows error
- [ ] Large datasets (1000+ contacts) work
- [ ] CSV format is correct
- [ ] Special characters are escaped
- [ ] Progress updates accurately

**UI/UX:**
- [ ] Responsive on mobile devices
- [ ] Button states update correctly
- [ ] Error messages are clear
- [ ] Success notification appears
- [ ] Loading spinner shows during export

**Accessibility:**
- [ ] Keyboard navigation works
- [ ] Screen reader compatibility
- [ ] Focus indicators visible
- [ ] ARIA labels present
- [ ] Color contrast sufficient

**Browser Testing:**
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

## Deployment

### Static Hosting Options

1. **GitHub Pages**
   ```bash
   git checkout -b gh-pages
   git push origin gh-pages
   ```

2. **Netlify**
   - Drag and drop project folder
   - Or connect GitHub repository

3. **Vercel**
   ```bash
   vercel --prod
   ```

4. **Cloudflare Pages**
   - Connect GitHub repository
   - Auto-deploy on push

### Configuration

No build process required - deploy as-is:
- No transpilation needed
- No bundling required
- No environment variables

### Custom Domain (Optional)

Add to hosting provider's settings:
- Point DNS to hosting provider
- Configure HTTPS (automatic with most providers)
- Update links in README if needed

## Maintenance

### Regular Updates

- **Bootstrap**: Check for security updates quarterly
- **Browser Compatibility**: Test with new browser releases
- **API Changes**: Monitor Trengo API changelog
- **Dependencies**: Keep CDN links current

### Monitoring

While no analytics are built-in, consider:
- Browser console for client-side errors
- GitHub Issues for user feedback
- Manual testing after browser updates

## Future Enhancements

### Planned Features

1. **Multiple Export Formats**
   - JSON export
   - Excel (XLSX) export
   - PDF export

2. **Advanced Filtering**
   - Date range selection
   - Tag-based filtering
   - Custom field selection

3. **Scheduled Exports**
   - Recurring export setup
   - Email delivery option
   - Export history

4. **Enhanced UI**
   - Dark mode
   - Multiple language support (i18n)
   - Drag-and-drop token file

### Technical Debt

- Add unit tests (Jest/Mocha)
- Implement E2E tests (Cypress/Playwright)
- Add TypeScript definitions
- Create npm package version
- Implement service worker for offline support

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidelines and coding standards.

## License

MIT License - see [LICENSE](LICENSE) file for details.

---

**Last Updated**: November 10, 2024  
**Version**: 2.0.0  
**Maintainer**: Juan Bojorquez

