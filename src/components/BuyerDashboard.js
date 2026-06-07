import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip
} from '@mui/material';
import { Discount, ShoppingCart, History, TrendingDown } from '@mui/icons-material';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const BuyerDashboard = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSpent: 0,
    discount: user?.wholesaleDiscount || 0,
    savedAmount: 0
  });

  useEffect(() => {
    fetchOrders();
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
        totalSpent: totalSpent,
        savedAmount: totalSpent * (prev.discount / 100)
      }));
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const statsCards = [
    { title: 'Total Orders', value: stats.totalOrders, icon: <ShoppingCart />, color: '#2196f3' },
    { title: 'Total Spent', value: `$${stats.totalSpent.toFixed(2)}`, icon: <History />, color: '#4caf50' },
    { title: 'Your Discount', value: `${stats.discount}%`, icon: <Discount />, color: '#ff9800' },
    { title: 'Amount Saved', value: `$${stats.savedAmount.toFixed(2)}`, icon: <TrendingDown />, color: '#f44336' }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Welcome back, {user?.name}
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" gutterBottom>
        Buyer Dashboard - Special wholesale pricing available!
      </Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statsCards.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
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

      {/* Discount Info Banner */}
      <Card sx={{ mb: 4, bgcolor: '#fff3e0', border: '1px solid #ff9800' }}>
        <CardContent>
          <Typography variant="h6" color="#ff9800">
            🎉 Wholesale Discount Active!
          </Typography>
          <Typography>
            As a registered buyer, you get {stats.discount}% discount on all products. 
            You've already saved ${stats.savedAmount.toFixed(2)}!
          </Typography>
        </CardContent>
      </Card>

      {/* Orders History */}
      <Typography variant="h5" gutterBottom>
        Your Purchase History
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Items</TableCell>
              <TableCell>Original Price</TableCell>
              <TableCell>Discount</TableCell>
              <TableCell>Final Amount</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order._id}>
                <TableCell>#{order._id.slice(-8)}</TableCell>
                <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
                <TableCell>{order.items.length} items</TableCell>
                <TableCell>${(order.totalAmount / (1 - stats.discount / 100)).toFixed(2)}</TableCell>
                <TableCell>${(order.totalAmount / (1 - stats.discount / 100) * stats.discount / 100).toFixed(2)}</TableCell>
                <TableCell><strong>${order.totalAmount.toFixed(2)}</strong></TableCell>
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

export default BuyerDashboard;