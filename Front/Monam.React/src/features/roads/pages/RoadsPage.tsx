
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  AppBar,
  Box,
  Toolbar,
  Typography,
} from '@mui/material';

import MapOutlinedIcon from '@mui/icons-material/MapOutlined';

import MapView from '../components/MapView';
import RoadsSidebar from '../components/RoadsSidebar';

import { logout } from '../../auth/authSlice';
import { useAppDispatch } from '../../../app/hooks';

function RoadsPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [roadsVisible, setRoadsVisible] = useState(true);
  const [isAddingPoint, setIsAddingPoint] = useState(false);

  const [selectedPoint, setSelectedPoint] =
    useState<[number, number] | null>(null);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  const handleAddPointClick = () => {
    setSelectedPoint(null);
    setIsAddingPoint((previous) => !previous);
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        backgroundColor: '#f8fafc',
      }}
    >
      {/* Header */}
      <AppBar
        position="static"
        elevation={1}
        sx={{ backgroundColor: '#173b59' }}
      >
        <Toolbar>
          <MapOutlinedIcon sx={{ mr: 1.5 }} />

         <Typography variant="h6" sx={{ fontWeight: 700 }}>
  MONAM GIS
</Typography>

          <Box sx={{ flexGrow: 1 }} />

          <Typography variant="body2">
            Road Management System
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          direction: 'ltr',
          flex: 1,
          minHeight: 0,
          width: '100%',
          overflow: 'hidden',
        }}
      >
        {/* Left Sidebar */}
        <RoadsSidebar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          roadsVisible={roadsVisible}
          onRoadsVisibilityChange={setRoadsVisible}
          isAddingPoint={isAddingPoint}
          onAddPointClick={handleAddPointClick}
          selectedPoint={selectedPoint}
          onLogout={handleLogout}
        />

        {/* Right Map */}
        <Box
          component="main"
          sx={{
            flex: 1,
            minWidth: 0,
            minHeight: 0,
            height: '100%',
          }}
        >
          <MapView
            searchQuery={searchQuery}
            roadsVisible={roadsVisible}
            isAddingPoint={isAddingPoint}
            onPointPlaced={(coordinates) => {
              setSelectedPoint(coordinates);
              setIsAddingPoint(false);
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}

export default RoadsPage;
