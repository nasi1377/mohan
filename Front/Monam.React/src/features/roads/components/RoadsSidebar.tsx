
import {
  Box,
  Button,
  Divider,
  FormControlLabel,
  Switch,
  TextField,
  Typography,
  InputAdornment,
} from '@mui/material';

import SearchIcon from '@mui/icons-material/Search';
import AddLocationAltIcon from '@mui/icons-material/AddLocationAlt';
import LayersIcon from '@mui/icons-material/Layers';
import RouteIcon from '@mui/icons-material/Route';
import LogoutIcon from '@mui/icons-material/Logout';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';

interface RoadsSidebarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;

  roadsVisible: boolean;
  onRoadsVisibilityChange: (visible: boolean) => void;

  isAddingPoint: boolean;
  onAddPointClick: () => void;

  selectedPoint: [number, number] | null;
  onLogout: () => void;
}

function RoadsSidebar({
  searchQuery,
  onSearchChange,
  roadsVisible,
  onRoadsVisibilityChange,
  isAddingPoint,
  onAddPointClick,
  selectedPoint,
  onLogout,
}: RoadsSidebarProps) {
  return (
    <Box
      component="aside"
      sx={{
        width: { xs: 260, md: 300 },
        minWidth: 260,
        flexShrink: 0,
        height: '100%',
        backgroundColor: '#ffffff',
        borderRight: '1px solid #e2e8f0',
        display: 'flex',
        flexDirection: 'column',
        p: 2.5,
        gap: 2.5,
        overflowY: 'auto',
      }}
    >
      {/* Sidebar Header */}
      <Box>
        <Typography
          variant="overline"
          sx={{
            color: '#64748b',
            letterSpacing: 1.5,
          }}
        >
          MONAM WORKSPACE
        </Typography>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: '#172b3b',
          }}
        >
          Map Tools
        </Typography>

        <Typography variant="caption" color="text.secondary">
          Manage your geographic data
        </Typography>
      </Box>

      <Divider />

      {/* Search Roads */}
      <Box>
        <Typography
          variant="subtitle2"
          sx={{ mb: 1, fontWeight: 700 }}
        >
          Search Roads
        </Typography>

        <TextField
          fullWidth
          size="small"
          placeholder="Search by name or road ID..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>

      <Divider />

      {/* Map Tools */}
      <Box>
        <Typography
          variant="subtitle2"
          sx={{
            mb: 1.5,
            color: '#64748b',
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          MAP TOOLS
        </Typography>

        <Button
          fullWidth
          startIcon={<AddLocationAltIcon />}
          variant={isAddingPoint ? 'contained' : 'outlined'}
          onClick={onAddPointClick}
          sx={{
            justifyContent: 'flex-start',
            textTransform: 'none',
            mb: 1.5,
          }}
        >
          {isAddingPoint
            ? 'Cancel Point Selection'
            : 'Add New Point'}
        </Button>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            mb: 1,
          }}
        >
          <LayersIcon color="action" />

          <Typography sx={{ fontWeight: 600 }}>
            Map Layers
          </Typography>
        </Box>

        <FormControlLabel
          control={
            <Switch
              checked={roadsVisible}
              onChange={(event) =>
                onRoadsVisibilityChange(event.target.checked)
              }
            />
          }
          label="Road Network"
        />

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            mt: 1,
          }}
        >
          <RouteIcon color="action" />

          <Typography variant="body2">
            Road Management
          </Typography>
        </Box>
      </Box>

      {/* Selected Point */}
      {selectedPoint && (
        <Box
          sx={{
            backgroundColor: '#eff6ff',
            borderRadius: 2,
            p: 1.5,
          }}
        >
          <Typography
            variant="body2"
            sx={{ fontWeight: 700 }}
          >
            Selected Point
          </Typography>

          <Typography variant="caption" display="block">
            Longitude: {selectedPoint[0].toFixed(6)}
          </Typography>

          <Typography variant="caption" display="block">
            Latitude: {selectedPoint[1].toFixed(6)}
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              mt: 1,
              display: 'block',
            }}
          >
            Draft point – not saved to database
          </Typography>
        </Box>
      )}

      {/* Push footer to bottom */}
      <Box sx={{ flexGrow: 1 }} />

      <Divider />

      {/* Logout */}
      <Box>
        <Button
          fullWidth
          color="error"
          startIcon={<LogoutIcon />}
          onClick={onLogout}
          sx={{
            justifyContent: 'flex-start',
            textTransform: 'none',
          }}
        >
          Logout
        </Button>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            mt: 2,
          }}
        >
          <MapOutlinedIcon
            fontSize="small"
            color="action"
          />

          <Typography
            variant="caption"
            color="text.secondary"
          >
            MONAM GIS Platform
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default RoadsSidebar;
