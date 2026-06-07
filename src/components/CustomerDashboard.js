import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip
} from '@mui/material';
import { ShoppingBag, Favorite, History, LocalOffer } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSpent: 0,
    wishlistCount: 0
  });

  useEffect(() => {
    fetchOrders();
    fetchWishlist();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(response.data);
      
      const totalSpent = response.data.reduce((sum, order) => sum + order.totalAmount, 0);
      setStats(prev => ({
        ...prev,
        totalOrders: response.data.length,
        totalSpent: totalSpent
      }));
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const fetchWishlist = async () => {
    // Implement wishlist functionality
    setStats(prev => ({ ...prev, wishlistCount: 0 }));
  };

  const statsCards = [
    { title: 'Total Orders', value: stats.totalOrders, icon: <ShoppingBag />, color: '#2196f3', action: () => navigate('/orders') },
    { title: 'Total Spent', value: `$${stats.totalSpent.toFixed(2)}`, icon: <History />, color: '#4caf50', action: () => navigate('/orders') },
    { title: 'Wishlist', value: stats.wishlistCount, icon: <Favorite />, color: '#f44336', action: () => navigate('/wishlist') },
    { title: 'Best Offers', value: 'View', icon: <LocalOffer />, color: '#ff9800', action: () => navigate('/products') }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Welcome back, {user?.name}!
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" gutterBottom>
        Customer Dashboard - Track your orders and discover great deals
      </Typography>

      {/* Quick Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statsCards.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ cursor: 'pointer' }} onClick={stat.action}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography color="textSecondary" gutterBottom>
                      {stat.title}
                    </Typography>
                    <Typography variant="h4">
                      {stat.value}
                    </Typography>
                  </Box>
                  <Box sx={{ color: stat.color, fontSize: 40 }}>
                    {stat.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Quick Actions */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Continue Shopping
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Discover our latest products and exclusive deals
              </Typography>
              <Button 
                variant="contained" 
                onClick={() => navigate('/products')}
                fullWidth
              >
                Shop Now
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                View Order History
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Track your recent orders and shipments
              </Typography>
              <Button 
                variant="outlined" 
                onClick={() => navigate('/orders')}
                fullWidth
              >
                View Orders
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Recent Orders */}
      <Typography variant="h5" gutterBottom>
        Recent Orders
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Items</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.slice(0, 5).map((order) => (
              <TableRow key={order._id}>
                <TableCell>#{order._id.slice(-8)}</TableCell>
                <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
                <TableCell>{order.items.length} items</TableCell>
                <TableCell>${order.totalAmount.toFixed(2)}</TableCell>
                <TableCell>
                  <Chip 
                    label={order.status}
                    color={order.status === 'delivered' ? 'success' : 'warning'}
                    size="small"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default CustomerDashboard;