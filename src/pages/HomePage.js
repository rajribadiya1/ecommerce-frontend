import React from 'react';
import { Container, Typography, Grid, Card, CardContent, CardMedia, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SecurityIcon from '@mui/icons-material/Security';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <ShoppingBagIcon sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: 'Premium Products',
      description: 'High-quality products curated just for you'
    },
    {
      icon: <LocalShippingIcon sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: 'Free Shipping',
      description: 'Free shipping on all orders over $50'
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: 'Secure Payment',
      description: '100% secure payment processing'
    },
    {
      icon: <SupportAgentIcon sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: '24/7 Support',
      description: 'Dedicated customer support team'
    }
  ];

  const categories = [
    {
      name: 'Electronics',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500',
      description: 'Latest gadgets and devices'
    },
    {
      name: 'Fashion',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500',
      description: 'Trendy clothing and accessories'
    },
    {
      name: 'Sports',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500',
      description: 'Equipment for active lifestyle'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <Box sx={{ 
        bgcolor: 'primary.main', 
        color: 'white', 
        py: 8,
        backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom align="center" fontWeight="bold">
            Welcome to E-Shop
          </Typography>
          <Typography variant="h5" align="center" paragraph>
            Discover amazing products at unbeatable prices
          </Typography>
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button 
              variant="contained" 
              size="large" 
              onClick={() => navigate('/products')}
              sx={{ 
                bgcolor: 'white', 
                color: 'primary.main',
                '&:hover': { bgcolor: '#f5f5f5' }
              }}
            >
              Shop Now
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container sx={{ py: 8 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Why Choose Us?
        </Typography>
        <Typography variant="subtitle1" align="center" color="text.secondary" paragraph>
          We provide the best shopping experience
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card sx={{ height: '100%', textAlign: 'center', py: 3 }}>
                <CardContent>
                  <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                  <Typography variant="h6" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Categories Section */}
      <Box sx={{ bgcolor: '#f5f5f5', py: 8 }}>
        <Container>
          <Typography variant="h4" align="center" gutterBottom>
            Shop by Category
          </Typography>
          <Grid container spacing={4} sx={{ mt: 2 }}>
            {categories.map((category, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card sx={{ height: '100%', cursor: 'pointer' }} onClick={() => navigate('/products')}>
                  <CardMedia
                    component="img"
                    height="250"
                    image={category.image}
                    alt={category.name}
                  />
                  <CardContent>
                    <Typography variant="h5" gutterBottom>
                      {category.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {category.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Featured Products Banner */}
      <Container sx={{ py: 8 }}>
        <Box sx={{ 
          bgcolor: '#764ba2', 
          color: 'white', 
          p: 6, 
          borderRadius: 2,
          textAlign: 'center',
          backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        }}>
          <Typography variant="h4" gutterBottom>
            Ready to Start Shopping?
          </Typography>
          <Typography variant="body1" paragraph>
            Get the best deals on thousands of products
          </Typography>
          <Button 
            variant="contained" 
            size="large" 
            onClick={() => navigate('/products')}
            sx={{ bgcolor: 'white', color: '#764ba2', mt: 2 }}
          >
            Browse All Products
          </Button>
        </Box>
      </Container>
    </>
  );
};

export default HomePage;