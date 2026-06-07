import React, { useState } from 'react';
import { 
  Container, 
  Paper, 
  TextField, 
  Button, 
  Typography, 
  Box, 
  Alert, 
  Link,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stepper,
  Step,
  StepLabel
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'customer',
    buyerInfo: {
      companyName: '',
      taxId: ''
    }
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBuyerInfoChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      buyerInfo: {
        ...prev.buyerInfo,
        [name]: value
      }
    }));
  };

  const handleNext = () => {
    if (activeStep === 0) {
      if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
        setError('Please fill in all fields');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }
      setError('');
      setActiveStep(1);
    } else if (activeStep === 1) {
      if (formData.role === 'buyer') {
        if (!formData.buyerInfo.companyName || !formData.buyerInfo.taxId) {
          setError('Please fill in company name and tax ID');
          return;
        }
      }
      setError('');
      handleSubmit();
    }
  };

  const handleBack = () => {
    setActiveStep(0);
    setError('');
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    const result = await register(
      formData.name, 
      formData.email, 
      formData.password, 
      formData.role,
      formData.role === 'buyer' ? formData.buyerInfo : null
    );
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  const steps = ['Personal Information', 'Account Type'];

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom align="center">
          Create Account
        </Typography>
        
        <Stepper activeStep={activeStep} sx={{ my: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {activeStep === 0 ? (
          <Box>
            <TextField
              fullWidth
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              margin="normal"
              required
            />
            
            <TextField
              fullWidth
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              margin="normal"
              required
            />
            
            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleInputChange}
              margin="normal"
              required
              helperText="Password must be at least 6 characters"
            />

            <TextField
              fullWidth
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              margin="normal"
              required
            />

            <Box sx={{ mt: 4 }}>
              <Button
                variant="contained"
                size="large"
                onClick={handleNext}
                fullWidth
                disabled={loading}
              >
                Next
              </Button>
            </Box>
          </Box>
        ) : (
          <Box>
            <FormControl fullWidth margin="normal">
              <InputLabel>Register As</InputLabel>
              <Select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                label="Register As"
              >
                <MenuItem value="customer">Customer - Regular shopping</MenuItem>
                <MenuItem value="buyer">Buyer - Wholesale pricing</MenuItem>
              </Select>
            </FormControl>

            {formData.role === 'buyer' && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Business Information
                </Typography>
                <TextField
                  fullWidth
                  label="Company Name"
                  name="companyName"
                  value={formData.buyerInfo.companyName}
                  onChange={handleBuyerInfoChange}
                  margin="normal"
                  required
                />
                <TextField
                  fullWidth
                  label="Tax ID / VAT Number"
                  name="taxId"
                  value={formData.buyerInfo.taxId}
                  onChange={handleBuyerInfoChange}
                  margin="normal"
                  required
                />
              </Box>
            )}

            <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
              <Button
                variant="outlined"
                size="large"
                onClick={handleBack}
                fullWidth
              >
                Back
              </Button>
              <Button
                variant="contained"
                size="large"
                onClick={handleNext}
                fullWidth
                disabled={loading}
              >
                {loading ? 'Creating Account...' : 'Register'}
              </Button>
            </Box>
          </Box>
        )}

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="body2">
            Already have an account?{' '}
            <Link component={RouterLink} to="/login">
              Login here
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

// THIS IS THE CRITICAL LINE - MAKE SURE IT EXISTS
export default RegisterPage;