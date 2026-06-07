import React, { useState, useEffect } from 'react';
import { List, ListItem, ListItemText, ListItemButton, Typography, Box, CircularProgress } from '@mui/material';
import axios from 'axios';

const CategorySidebar = ({ selectedCategory, onCategoryChange }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/products/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Categories
      </Typography>
      <List>
        <ListItem disablePadding>
          <ListItemButton 
            selected={selectedCategory === 'All'}
            onClick={() => onCategoryChange('All')}
          >
            <ListItemText primary={`All Products`} />
          </ListItemButton>
        </ListItem>
        {categories.map((category) => (
          <ListItem key={category.name} disablePadding>
            <ListItemButton 
              selected={selectedCategory === category.name}
              onClick={() => onCategoryChange(category.name)}
            >
              <ListItemText 
                primary={`${category.name} (${category.count})`} 
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default CategorySidebar;