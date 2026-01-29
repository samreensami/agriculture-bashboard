// data.js - Mock data for the Agriculture Dashboard

// Sample crop data
const cropsData = [
    {
        id: 1,
        name: "Wheat",
        type: "Grain",
        season: "Spring",
        area: 120.5,
        expectedYield: 240.8,
        status: "Growing"
    },
    {
        id: 2,
        name: "Corn",
        type: "Grain",
        season: "Summer",
        area: 85.2,
        expectedYield: 320.5,
        status: "Harvest Ready"
    },
    {
        id: 3,
        name: "Tomatoes",
        type: "Vegetable",
        season: "Summer",
        area: 15.3,
        expectedYield: 45.2,
        status: "Growing"
    },
    {
        id: 4,
        name: "Soybeans",
        type: "Legume",
        season: "Spring",
        area: 95.7,
        expectedYield: 180.3,
        status: "Seeded"
    },
    {
        id: 5,
        name: "Rice",
        type: "Grain",
        season: "Summer",
        area: 68.9,
        expectedYield: 150.6,
        status: "Growing"
    },
    {
        id: 6,
        name: "Potatoes",
        type: "Vegetable",
        season: "Fall",
        area: 25.4,
        expectedYield: 85.7,
        status: "Planned"
    },
    {
        id: 7,
        name: "Apples",
        type: "Fruit",
        season: "Fall",
        area: 32.1,
        expectedYield: 65.4,
        status: "Growing"
    },
    {
        id: 8,
        name: "Sunflowers",
        type: "Oilseed",
        season: "Summer",
        area: 45.8,
        expectedYield: 78.9,
        status: "Harvested"
    }
];

// Farm distribution data
const farmDistributionData = {
    labels: ['Grains', 'Vegetables', 'Fruits', 'Legumes', 'Oilseeds'],
    datasets: [{
        label: 'Number of Farms',
        data: [12, 8, 5, 7, 4],
        backgroundColor: [
            '#4CAF50',
            '#FFC107',
            '#F44336',
            '#2196F3',
            '#9C27B0'
        ],
        borderWidth: 1
    }]
};

// Crop yield data
const cropYieldData = {
    labels: ['Wheat', 'Corn', 'Rice', 'Soybeans', 'Tomatoes', 'Potatoes'],
    datasets: [{
        label: 'Expected Yield (tons)',
        data: [240.8, 320.5, 150.6, 180.3, 45.2, 85.7],
        backgroundColor: [
            'rgba(76, 175, 80, 0.7)',
            'rgba(255, 193, 7, 0.7)',
            'rgba(33, 150, 243, 0.7)',
            'rgba(156, 39, 176, 0.7)',
            'rgba(244, 67, 54, 0.7)',
            'rgba(158, 158, 158, 0.7)'
        ],
        borderColor: [
            'rgba(76, 175, 80, 1)',
            'rgba(255, 193, 7, 1)',
            'rgba(33, 150, 243, 1)',
            'rgba(156, 39, 176, 1)',
            'rgba(244, 67, 54, 1)',
            'rgba(158, 158, 158, 1)'
        ],
        borderWidth: 1
    }]
};

// Dashboard statistics
const dashboardStats = {
    totalCrops: cropsData.length,
    totalFarms: 36,
    totalYield: cropsData.reduce((sum, crop) => sum + crop.expectedYield, 0),
    totalRevenue: 1250000 // in dollars
};