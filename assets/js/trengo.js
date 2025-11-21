/**
 * Trengo Client Exporter
 * A modern JavaScript module for exporting Trengo contacts to CSV format
 * @version 2.0.0
 */

class TrengoExporter {
  constructor() {
    this.clients = [];
    this.isExporting = false;
    this.API_BASE_URL = 'https://app.trengo.eu/api/v2/contacts';
    this.RATE_LIMIT_DELAY = 1500; // milliseconds between requests
    
    this.initializeEventListeners();
  }

  /**
   * Initialize event listeners for the application
   */
  initializeEventListeners() {
    const exportBtn = document.getElementById('exportBtn');
    const tokenInput = document.getElementById('accessToken');

    if (exportBtn) {
      exportBtn.addEventListener('click', () => this.handleExport());
    }

    if (tokenInput) {
      tokenInput.addEventListener('input', () => this.validateToken());
    }
  }

  /**
   * Validate the access token input
   * @returns {boolean} Whether the token is valid
   */
  validateToken() {
    const tokenInput = document.getElementById('accessToken');
    const token = tokenInput.value.trim();
    const errorElement = document.getElementById('tokenError');
    
    if (!token) {
      this.showError(errorElement, 'Access token is required');
      return false;
    }
    
    if (token.length < 10) {
      this.showError(errorElement, 'Access token appears to be invalid');
      return false;
    }
    
    this.hideError(errorElement);
    return true;
  }

  /**
   * Show error message
   * @param {HTMLElement} element - The error element
   * @param {string} message - The error message
   */
  showError(element, message) {
    if (element) {
      element.textContent = message;
      element.style.display = 'block';
    }
  }

  /**
   * Hide error message
   * @param {HTMLElement} element - The error element
   */
  hideError(element) {
    if (element) {
      element.style.display = 'none';
    }
  }

  /**
   * Handle the export button click
   */
  async handleExport() {
    if (!this.validateToken() || this.isExporting) {
      return;
    }

    const tokenInput = document.getElementById('accessToken');
    const token = tokenInput.value.trim();
    
    this.setExportingState(true);
    this.clients = [];

    try {
      await this.fetchAllClients(token);
      const csvData = this.convertToCSV(this.clients);
      const fileName = `Trengo_Clients_${this.getFormattedDate()}.csv`;
      this.downloadCSV(csvData, fileName);
      this.showSuccessMessage(`Successfully exported ${this.clients.length} clients!`);
    } catch (error) {
      this.handleExportError(error);
    } finally {
      this.setExportingState(false);
    }
  }

  /**
   * Set the exporting state and update UI accordingly
   * @param {boolean} isExporting - Whether export is in progress
   */
  setExportingState(isExporting) {
    this.isExporting = isExporting;
    const exportBtn = document.getElementById('exportBtn');
    const exportingText = document.getElementById('exporting');
    const progressBar = document.getElementById('progressBar');

    if (exportBtn) {
      exportBtn.disabled = isExporting;
      exportBtn.innerHTML = isExporting 
        ? '<span class="spinner-border spinner-border-sm me-2"></span>Exporting...'
        : '<i class="bi bi-download me-2"></i>Export Clients';
    }

    if (exportingText) {
      exportingText.style.display = isExporting ? 'block' : 'none';
    }

    if (progressBar) {
      progressBar.style.display = isExporting ? 'block' : 'none';
    }
  }

  /**
   * Fetch all clients from Trengo API with pagination
   * @param {string} token - The API access token
   * @param {string|null} url - The API URL (optional, defaults to first page)
   */
  async fetchAllClients(token, url = null) {
    const apiUrl = url || `${this.API_BASE_URL}?page=1`;
    
    try {
      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const data = await response.json();
      
      if (data.data && Array.isArray(data.data)) {
        this.clients = this.clients.concat(data.data);
        this.updateProgress(data);
      }

      // Fetch next page if available
      if (data.links?.next) {
        await this.delay(this.RATE_LIMIT_DELAY);
        await this.fetchAllClients(token, data.links.next);
      }
    } catch (error) {
      console.error('Error fetching clients:', error);
      throw error;
    }
  }

  /**
   * Update progress indicator
   * @param {Object} data - The API response data
   */
  updateProgress(data) {
    const exportingText = document.getElementById('exporting');
    if (exportingText && data.meta) {
      const { current_page, last_page, total } = data.meta;
      exportingText.textContent = `Loading page ${current_page} of ${last_page} (${this.clients.length} of ${total} clients)`;
    }
  }

  /**
   * Convert JSON data to CSV format
   * @param {Array} jsonData - Array of objects to convert
   * @returns {string} CSV formatted string
   */
  convertToCSV(jsonData) {
    if (!jsonData || jsonData.length === 0) {
      throw new Error('No data to export');
    }

    const headers = Object.keys(jsonData[0]);
    const csvRows = [];

    // Add headers
    csvRows.push(headers.join(','));

    // Add data rows
    jsonData.forEach(item => {
      const values = headers.map(header => {
        const value = item[header];
        // Escape values that contain commas or quotes
        const escapedValue = typeof value === 'string' && (value.includes(',') || value.includes('"'))
          ? `"${value.replace(/"/g, '""')}"`
          : value;
        return escapedValue ?? '';
      });
      csvRows.push(values.join(','));
    });

    return csvRows.join('\n');
  }

  /**
   * Download CSV file
   * @param {string} csvData - The CSV formatted data
   * @param {string} fileName - The name for the downloaded file
   */
  downloadCSV(csvData, fileName) {
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.href = url;
      link.download = fileName;
      link.style.display = 'none';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up the URL object
      setTimeout(() => URL.revokeObjectURL(url), 100);
    }
  }

  /**
   * Get formatted date string
   * @returns {string} Formatted date (DD-MM-YYYY)
   */
  getFormattedDate() {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = today.getFullYear();
    
    return `${day}-${month}-${year}`;
  }

  /**
   * Show success message
   * @param {string} message - Success message to display
   */
  showSuccessMessage(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show mt-3';
    alertDiv.innerHTML = `
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const cardBody = document.querySelector('.card-body');
    if (cardBody) {
      cardBody.appendChild(alertDiv);
      setTimeout(() => alertDiv.remove(), 5000);
    }
  }

  /**
   * Handle export errors
   * @param {Error} error - The error object
   */
  handleExportError(error) {
    console.error('Export error:', error);
    
    let errorMessage = 'An error occurred during export. Please try again.';
    
    if (error.message.includes('401')) {
      errorMessage = 'Invalid access token. Please check your token and try again.';
    } else if (error.message.includes('403')) {
      errorMessage = 'Access forbidden. Please check your permissions.';
    } else if (error.message.includes('404')) {
      errorMessage = 'API endpoint not found. Please contact support.';
    } else if (error.message === 'No data to export') {
      errorMessage = 'No clients found to export.';
    }
    
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-danger alert-dismissible fade show mt-3';
    alertDiv.innerHTML = `
      <strong>Error:</strong> ${errorMessage}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const cardBody = document.querySelector('.card-body');
    if (cardBody) {
      cardBody.appendChild(alertDiv);
    }
  }

  /**
   * Utility function to delay execution
   * @param {number} ms - Milliseconds to delay
   * @returns {Promise} Promise that resolves after delay
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Initialize the application when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new TrengoExporter());
} else {
  new TrengoExporter();
}
