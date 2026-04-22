const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', async (req, res) => {
  try {
    const customerGroupId = 5;
    
    // Dynamic import for node-fetch (ESM module)
    const { default: fetch } = await import('node-fetch');

    const response = await fetch(
      `https://api.bigcommerce.com/stores/${process.env.BIGCOMMERCE_STORE_HASH}/v2/customer_groups/${customerGroupId}`,
      {
        method: 'GET',
        headers: {
          'X-Auth-Token': process.env.BIGCOMMERCE_ACCESS_TOKEN,
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      }
    );

    const data = await response.json();

    res.status(response.status).json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Something went wrong',
      error: error.message
    });
  }
});

// Get all customer groups (no filtering)
app.get('/customer-groups', async (req, res) => {
  try {
    // Dynamic import for node-fetch (ESM module)
    const { default: fetch } = await import('node-fetch');

    const response = await fetch(
      `https://api.bigcommerce.com/stores/${process.env.BIGCOMMERCE_STORE_HASH}/v2/customer_groups`,
      {
        method: 'GET',
        headers: {
          'X-Auth-Token': process.env.BIGCOMMERCE_ACCESS_TOKEN,
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      }
    );

    const allCustomerGroups = await response.json();

    res.status(response.status).json({
      success: true,
      data: allCustomerGroups,
      total: Array.isArray(allCustomerGroups) ? allCustomerGroups.length : 1
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Something went wrong',
      error: error.message
    });
  }
});

// Get filtered customer groups [4, 5]
app.get('/customer-groups/filtered', async (req, res) => {
  try {
    // Dynamic import for node-fetch (ESM module)
    const { default: fetch } = await import('node-fetch');

    const response = await fetch(
      `https://api.bigcommerce.com/stores/${process.env.BIGCOMMERCE_STORE_HASH}/v2/customer_groups`,
      {
        method: 'GET',
        headers: {
          'X-Auth-Token': process.env.BIGCOMMERCE_ACCESS_TOKEN,
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      }
    );

    const allCustomerGroups = await response.json();

    // Hardcoded customer group array [4, 5] - using Set for better performance
    const filterIds = new Set([4, 5]);
    
    // Filter the customer groups
    const filteredGroups = Array.isArray(allCustomerGroups) 
      ? allCustomerGroups.filter(group => filterIds.has(group.id))
      : allCustomerGroups;

    res.status(response.status).json({
      success: true,
      data: filteredGroups,
      total: Array.isArray(filteredGroups) ? filteredGroups.length : 1
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Something went wrong',
      error: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`http://localhost:${PORT}`);
});