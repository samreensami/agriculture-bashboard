// app.js - Main application logic for Agriculture Dashboard

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeSidebarToggle();
    initializeSearchFunctionality();
    initializeCropManagement();
    initializeCharts();
    renderDashboardStats();
    renderCropTable(cropsData);
});

// Initialize sidebar toggle functionality
function initializeSidebarToggle() {
    const sidebarCollapse = document.getElementById('sidebarCollapse');
    const sidebar = document.getElementById('sidebar');
    
    if (sidebarCollapse) {
        sidebarCollapse.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
}

// Initialize search functionality for the crop table
function initializeSearchFunctionality() {
    const searchInput = document.getElementById('searchInput');
    
    if (searchInput) {
        searchInput.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase();
            filterCrops(searchTerm);
        });
    }
}

// Filter crops based on search term
function filterCrops(searchTerm) {
    const filteredCrops = cropsData.filter(crop => {
        return (
            crop.name.toLowerCase().includes(searchTerm) ||
            crop.type.toLowerCase().includes(searchTerm) ||
            crop.season.toLowerCase().includes(searchTerm) ||
            crop.status.toLowerCase().includes(searchTerm)
        );
    });
    
    renderCropTable(filteredCrops);
}

// Initialize crop management functionality
function initializeCropManagement() {
    const saveCropBtn = document.getElementById('saveCropBtn');
    const cropForm = document.getElementById('cropForm');
    
    if (saveCropBtn && cropForm) {
        saveCropBtn.addEventListener('click', function() {
            if (validateCropForm()) {
                addNewCrop();
                // Reset form and close modal
                cropForm.reset();
                const modalElement = bootstrap.Modal.getInstance(document.getElementById('addCropModal'));
                if (modalElement) {
                    modalElement.hide();
                }
            }
        });
    }
}

// Validate crop form inputs
function validateCropForm() {
    let isValid = true;
    const formElements = document.querySelectorAll('#cropForm [required]');
    
    formElements.forEach(element => {
        const feedback = element.parentNode.querySelector('.invalid-feedback');
        
        if (!element.value.trim()) {
            element.classList.add('is-invalid');
            if (feedback) feedback.style.display = 'block';
            isValid = false;
        } else {
            element.classList.remove('is-invalid');
            if (feedback) feedback.style.display = 'none';
        }
    });
    
    return isValid;
}

// Add a new crop to the data array
function addNewCrop() {
    const cropName = document.getElementById('cropName').value;
    const cropType = document.getElementById('cropType').value;
    const season = document.getElementById('season').value;
    const area = parseFloat(document.getElementById('area').value);
    const expectedYield = parseFloat(document.getElementById('expectedYield').value);
    const status = document.getElementById('status').value;
    
    // Generate a new ID (simple increment of the highest existing ID)
    const newId = cropsData.length > 0 ? Math.max(...cropsData.map(c => c.id)) + 1 : 1;
    
    const newCrop = {
        id: newId,
        name: cropName,
        type: cropType,
        season: season,
        area: area,
        expectedYield: expectedYield,
        status: status
    };
    
    cropsData.push(newCrop);
    
    // Re-render the table with the updated data
    renderCropTable(cropsData);
    
    // Update dashboard stats
    updateDashboardStats();
    
    // Show success message
    showAlert('Crop added successfully!', 'success');
}

// Delete a crop by ID
function deleteCrop(id) {
    if (confirm('Are you sure you want to delete this crop?')) {
        const index = cropsData.findIndex(crop => crop.id === id);
        if (index !== -1) {
            cropsData.splice(index, 1);
            
            // Re-render the table with the updated data
            renderCropTable(cropsData);
            
            // Update dashboard stats
            updateDashboardStats();
            
            // Show success message
            showAlert('Crop deleted successfully!', 'success');
        }
    }
}

// Render the crop table with provided data
function renderCropTable(data) {
    const tableBody = document.getElementById('cropTableBody');
    
    if (!tableBody) return;
    
    // Clear existing table rows
    tableBody.innerHTML = '';
    
    // Populate table with data
    data.forEach(crop => {
        const row = document.createElement('tr');
        
        // Format status with appropriate badge class
        let statusClass = '';
        switch(crop.status.toLowerCase()) {
            case 'planned':
                statusClass = 'status-planned';
                break;
            case 'seeded':
                statusClass = 'status-seeded';
                break;
            case 'growing':
                statusClass = 'status-growing';
                break;
            case 'harvest ready':
                statusClass = 'status-ready';
                break;
            case 'harvested':
                statusClass = 'status-harvested';
                break;
            default:
                statusClass = 'status-planned';
        }
        
        row.innerHTML = `
            <td>${crop.id}</td>
            <td>${crop.name}</td>
            <td>${crop.type}</td>
            <td>${crop.season}</td>
            <td>${crop.area}</td>
            <td>${crop.expectedYield}</td>
            <td><span class="status-badge ${statusClass}">${crop.status}</span></td>
            <td>
                <button class="btn btn-sm btn-danger" onclick="deleteCrop(${crop.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Render dashboard statistics
function renderDashboardStats() {
    document.getElementById('totalCrops').textContent = dashboardStats.totalCrops;
    document.getElementById('totalFarms').textContent = dashboardStats.totalFarms;
    document.getElementById('totalYield').textContent = dashboardStats.totalYield.toFixed(1);
    document.getElementById('totalRevenue').textContent = '$' + dashboardStats.totalRevenue.toLocaleString();
}

// Update dashboard statistics when data changes
function updateDashboardStats() {
    dashboardStats.totalCrops = cropsData.length;
    dashboardStats.totalYield = cropsData.reduce((sum, crop) => sum + crop.expectedYield, 0);
    
    document.getElementById('totalCrops').textContent = dashboardStats.totalCrops;
    document.getElementById('totalYield').textContent = dashboardStats.totalYield.toFixed(1);
}

// Initialize charts
function initializeCharts() {
    // Initialize crop yield bar chart
    const yieldCtx = document.getElementById('yieldChart').getContext('2d');
    window.yieldChart = new Chart(yieldCtx, {
        type: 'bar',
        data: cropYieldData,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Crop Yield Distribution (tons)'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Yield (tons)'
                    }
                }
            }
        }
    });
    
    // Initialize farm distribution pie chart
    const farmCtx = document.getElementById('farmChart').getContext('2d');
    window.farmChart = new Chart(farmCtx, {
        type: 'pie',
        data: farmDistributionData,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Farm Distribution by Type'
                }
            }
        }
    });
}

// Show alert message
function showAlert(message, type) {
    // Remove any existing alerts
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    // Create new alert
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.setAttribute('role', 'alert');
    
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    // Auto-hide the alert after 3 seconds
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 3000);
}

// Make deleteCrop function globally accessible for inline event handlers
window.deleteCrop = deleteCrop;