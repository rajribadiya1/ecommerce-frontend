import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Grid, 
  Card, 
  CardMedia, 
  CardContent, 
  Typography, 
  CardActions, 
  Button, 
  Rating, 
  CircularProgress, 
  TextField, 
  MenuItem,
  Box,
  Drawer,
  IconButton,
  useMediaQuery,
  Slider,
  FormControl,
  InputLabel,
  Select
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [categories, setCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [totalProducts, setTotalProducts] = useState(0);
  
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const isMobile = useMediaQuery('(max-width:600px)');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/products');
      console.log('API Response:', response.data);
      
      let productsArray = [];
      let categoriesArray = [];
      
      // Handle the API response format
      if (response.data && response.data.products && Array.isArray(response.data.products)) {
        // New format with products array
        productsArray = response.data.products;
        categoriesArray = response.data.categories || [];
        setTotalProducts(response.data.total || productsArray.length);
      } else if (response.data && Array.isArray(response.data)) {
        // Old format - direct array
        productsArray = response.data;
        const uniqueCategories = [...new Set(productsArray.map(p => p.category))];
        categoriesArray = uniqueCategories;
        setTotalProducts(productsArray.length);
      } else {
        productsArray = [];
        setTotalProducts(0);
      }
      
      setAllProducts(productsArray);
      setProducts(productsArray);
      setCategories(['All', ...categoriesArray]);
      
      // Set price range based on products
      if (productsArray.length > 0) {
        const prices = productsArray.map(p => p.price || 0);
        const minPrice = Math.min(...prices);
        const maxPrice = Math.max(...prices);
        setPriceRange([minPrice, maxPrice]);
      }
      
    } catch (error) {
      console.error('Error fetching products:', error);
      setProducts([]);
      setAllProducts([]);
      setTotalProducts(0);
    } finally {
      setLoading(false);
    }
  };

  // Apply filters
  useEffect(() => {
    let filtered = Array.isArray(allProducts) ? [...allProducts] : [];
    
    // Filter by search
    if (search && search.trim() !== '') {
      filtered = filtered.filter(product => 
        (product.name || '').toLowerCase().includes(search.toLowerCase()) ||
        (product.description || '').toLowerCase().includes(search.toLowerCase())
      );
    }
    
    // Filter by category
    if (category !== 'All') {
      filtered = filtered.filter(product => product.category === category);
    }
    
    // Filter by price range
    filtered = filtered.filter(product => 
      (product.price || 0) >= priceRange[0] && (product.price || 0) <= priceRange[1]
    );
    
    // Sort products
    if (sortBy === 'price_asc') {
      filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortBy === 'price_desc') {
      filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === 'name_asc') {
      filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    }
    
    setProducts(filtered);
  }, [search, category, priceRange, sortBy, allProducts]);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
  };

  const handleClearFilters = () => {
    setSearch('');
    setCategory('All');
    if (Array.isArray(allProducts) && allProducts.length > 0) {
      const prices = allProducts.map(p => p.price || 0);
      setPriceRange([Math.min(...prices), Math.max(...prices)]);
    }
    setSortBy('');
  };

  const filterContent = (
    <Box sx={{ width: isMobile ? 280 : 280, p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Filters
      </Typography>
      
      <TextField
        fullWidth
        label="Search Products"
        variant="outlined"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        size="small"
        sx={{ mb: 2 }}
      />
      
      <FormControl fullWidth size="small" sx={{ mb: 2 }}>
        <InputLabel>Category</InputLabel>
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          label="Category"
        >
          {categories.map(cat => (
            <MenuItem key={cat} value={cat}>{cat}</MenuItem>
          ))}
        </Select>
      </FormControl>
      
      <Typography gutterBottom>Price Range</Typography>
      <Slider
        value={priceRange}
        onChange={(e, newValue) => setPriceRange(newValue)}
        valueLabelDisplay="auto"
        min={Array.isArray(allProducts) && allProducts.length > 0 ? Math.min(...allProducts.map(p => p.price || 0)) : 0}
        max={Array.isArray(allProducts) && allProducts.length > 0 ? Math.max(...allProducts.map(p => p.price || 0)) : 1000}
        sx={{ mb: 2 }}
      />
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="caption">${priceRange[0]}</Typography>
        <Typography variant="caption">${priceRange[1]}</Typography>
      </Box>
      
      <FormControl fullWidth size="small" sx={{ mb: 2 }}>
        <InputLabel>Sort By</InputLabel>
        <Select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          label="Sort By"
        >
          <MenuItem value="">None</MenuItem>
          <MenuItem value="price_asc">Price: Low to High</MenuItem>
          <MenuItem value="price_desc">Price: High to Low</MenuItem>
          <MenuItem value="rating">Rating</MenuItem>
          <MenuItem value="name_asc">Name A-Z</MenuItem>
        </Select>
      </FormControl>
      
      <Button 
        variant="outlined" 
        fullWidth 
        onClick={handleClearFilters}
        sx={{ mt: 1 }}
      >
        Clear Filters
      </Button>
    </Box>
  );

  if (loading) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4" component="h1">
          Our Products
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Showing {products.length} of {totalProducts} products
        </Typography>
        
        {isMobile && (
          <IconButton onClick={() => setMobileOpen(true)} color="primary">
            <FilterListIcon />
          </IconButton>
        )}
      </Box>
      
      <Grid container spacing={3}>
        {/* Desktop Sidebar */}
        {!isMobile && (
          <Grid item xs={12} md={3}>
            {filterContent}
          </Grid>
        )}
        
        {/* Products Grid */}
        <Grid item xs={12} md={9}>
          {products.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography variant="h6" gutterBottom>
                No products found
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Try adjusting your filters or search criteria
              </Typography>
              <Button variant="contained" onClick={handleClearFilters}>
                Clear All Filters
              </Button>
            </Box>
          ) : (
            <Grid container spacing={3}>
              {products.map((product) => (
                <Grid item key={product._id || product.id} xs={12} sm={6} md={4}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.02)' } }}>
                    <CardMedia
                      component="img"
                      height="200"
                      image={product.image || 'https://via.placeholder.com/200'}
                      alt={product.name || 'Product'}
                      sx={{ objectFit: 'cover', cursor: 'pointer' }}
                      onClick={() => navigate(`/product/${product._id || product.id}`)}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography 
                        gutterBottom 
                        variant="h6" 
                        component="h2"
                        sx={{ cursor: 'pointer', fontWeight: 'bold' }}
                        onClick={() => navigate(`/product/${product._id || product.id}`)}
                      >
                        {product.name || 'Product Name'}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {(product.description || '').substring(0, 100)}...
                      </Typography>
                      <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold', mb: 1 }}>
                        ${(product.price || 0).toFixed(2)}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Rating value={product.rating || 4.5} precision={0.5} readOnly size="small" />
                        <Typography variant="caption" color="text.secondary">
                          ({product.rating || 4.5})
                        </Typography>
                      </Box>
                      <Typography variant="body2" color={product.stock > 0 ? 'success.main' : 'error.main'}>
                        {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                      </Typography>
                    </CardContent>
                    <CardActions sx={{ p: 2, pt: 0, flexDirection: 'column', gap: 1 }}>
                      <Button 
                        size="small" 
                        color="primary" 
                        variant="contained"
                        fullWidth
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock === 0}
                      >
                        {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                      </Button>
                      <Button 
                        size="small" 
                        color="secondary" 
                        variant="outlined"
                        fullWidth
                        onClick={() => navigate(`/product/${product._id || product.id}`)}
                      >
                        View Details
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Grid>
      </Grid>
      
      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      >
        {filterContent}
      </Drawer>
    </Container>
  );
};

export default ProductsPage;