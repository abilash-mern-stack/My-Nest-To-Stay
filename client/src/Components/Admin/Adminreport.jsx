import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import config from '../../config';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Alert,
  IconButton,
  Card,
  CardContent,
  Chip,
  TextField,
  Stack,
  Grid,
  Tooltip,
  ToggleButton,
  ToggleButtonGroup,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TablePagination
} from '@mui/material';
import {
  Logout as LogoutIcon,
  Refresh as RefreshIcon,
  TrendingUp as TrendingUpIcon,
  Today as TodayIcon,
  DateRange as DateRangeIcon,
  CalendarMonth as CalendarMonthIcon,
  Download as DownloadIcon,
  Clear as ClearIcon,
  FilterList as FilterIcon,
  GridView as GridViewIcon,
  TableChart as TableChartIcon,
  FileDownload as FileDownloadIcon,
  PictureAsPdf as PictureAsPdfIcon,
  ArrowDownward as ArrowDownwardIcon,
  ArrowUpward as ArrowUpwardIcon
} from '@mui/icons-material';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import * as XLSX from 'xlsx';

const AdminReport = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    loading: true,
    recent: []
  });
  const [error, setError] = useState('');
  const [authChecking, setAuthChecking] = useState(true);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'excel'
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });
  const [exportDialog, setExportDialog] = useState(false);
  const [exportFormat, setExportFormat] = useState('csv');

  // Filter states
  const [filters, setFilters] = useState({
    name: '',
    phone: '',
    fromDate: '',
    toDate: ''
  });

  // Pagination states
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Check authentication
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    const isAuthenticated = localStorage.getItem('isAuthenticated');

    if (!token || !isAuthenticated || token !== 'admin-token-123') {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('isAuthenticated');
      navigate('/admin');
    } else {
      setAuthChecking(false);
    }
  }, [navigate]);

  // Fetch data only after auth check
  useEffect(() => {
    if (!authChecking) {
      fetchData();
    }
  }, [authChecking]);

  const fetchData = async () => {
    try {
      setData(prev => ({ ...prev, loading: true }));
      setError('');

      const token = localStorage.getItem('adminToken');

      const recentRes = await axios.get(`${config.apiURL}/registerpage/registrations/recent`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setData({
        loading: false,
        recent: recentRes.data.registrations || recentRes.data || []
      });

    } catch (err) {
      console.error('Fetch error:', err);
      setError('Failed to load data. Please check your connection and try again.');
      setData({ loading: false, recent: [] });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('isAuthenticated');
    navigate('/admin');
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      name: '',
      phone: '',
      fromDate: '',
      toDate: ''
    });
  };

  // Sort data
  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Get sorted and filtered data
  const filteredData = useMemo(() => {
    let result = (data.recent || []).filter(row => {
      const name = (row.name || row.fullName || '').toLowerCase();
      const phone = (row.phone || row.phoneNumber || '').toLowerCase();
      const regDate = row.createdAt ? new Date(row.createdAt) : null;

      if (filters.name && !name.includes(filters.name.toLowerCase())) {
        return false;
      }

      if (filters.phone && !phone.includes(filters.phone.toLowerCase())) {
        return false;
      }

      if (filters.fromDate && regDate) {
        const fromDate = new Date(filters.fromDate);
        fromDate.setHours(0, 0, 0, 0);
        if (regDate < fromDate) return false;
      }

      if (filters.toDate && regDate) {
        const toDate = new Date(filters.toDate);
        toDate.setHours(23, 59, 59, 999);
        if (regDate > toDate) return false;
      }

      return true;
    });

    // Sort data
    if (sortConfig.key) {
      result.sort((a, b) => {
        let aVal = a[sortConfig.key];
        let bVal = b[sortConfig.key];

        if (sortConfig.key === 'createdAt') {
          aVal = aVal ? new Date(aVal) : null;
          bVal = bVal ? new Date(bVal) : null;
        }

        // If values are null/undefined, push them to the end
        if (aVal == null && bVal == null) return 0;
        if (aVal == null) return sortConfig.direction === 'asc' ? 1 : -1;
        if (bVal == null) return sortConfig.direction === 'asc' ? -1 : 1;

        if (aVal < bVal) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aVal > bVal) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return result;
  }, [data.recent, filters, sortConfig]);

  // Reset page when filtered data or rowsPerPage changes
  useEffect(() => {
    setPage(0);
  }, [filteredData, rowsPerPage]);

  // Paginated slice for current view
  const paginatedData = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredData.slice(start, start + rowsPerPage);
  }, [filteredData, page, rowsPerPage]);

  // Calculate statistics
  const stats = useMemo(() => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    weekStart.setHours(0, 0, 0, 0);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    let todayCount = 0;
    let weekCount = 0;
    let monthCount = 0;

    filteredData.forEach(row => {
      if (row.createdAt) {
        const regDate = new Date(row.createdAt);

        if (regDate >= todayStart) {
          todayCount++;
        }
        if (regDate >= weekStart) {
          weekCount++;
        }
        if (regDate >= monthStart) {
          monthCount++;
        }
      }
    });

    return {
      total: filteredData.length,
      today: todayCount,
      week: weekCount,
      month: monthCount
    };
  }, [filteredData]);

  // Export functions (exports the full filtered dataset)
  const exportToCSV = () => {
    const headers = ['Name', 'Phone Number', 'Email', 'Registration Date', 'Status'];
    const csvContent = [
      headers.join(','),
      ...filteredData.map(row => [
        `"${(row.name || row.fullName || 'N/A').toString().replace(/"/g, '""')}"`,
        row.phone || row.phoneNumber || 'N/A',
        row.email || 'N/A',
        row.createdAt ? new Date(row.createdAt).toISOString() : 'N/A',
        'Active'
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    downloadFile(blob, 'csv');
  };

  const exportToExcel = () => {
    const wsData = [
      ['Name', 'Phone Number', 'Email', 'Registration Date', 'Status'],
      ...filteredData.map(row => [
        row.name || row.fullName || 'N/A',
        row.phone || row.phoneNumber || 'N/A',
        row.email || 'N/A',
        row.createdAt ? new Date(row.createdAt).toLocaleString('en-IN') : 'N/A',
        'Active'
      ])
    ];

    const ws = XLSX.utils.aoa_to_sheet(wsData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Registrations');

    // Style header row (note: some XLSX libraries honor styles, some don't depending on env)
    const headerStyle = {
      font: { bold: true, color: { rgb: "FFFFFF" } },
      fill: { fgColor: { rgb: "2196F3" } },
      alignment: { horizontal: "center" }
    };

    for (let col = 0; col < wsData[0].length; col++) {
      const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
      if (!ws[cellAddress]) ws[cellAddress] = {};
      ws[cellAddress].s = headerStyle;
    }

    const colWidths = wsData[0].map((_, colIndex) => {
      return Math.max(
        ...wsData.map(row => (row[colIndex] || '').toString().length),
        wsData[0][colIndex].length
      ) + 2;
    });
    ws['!cols'] = colWidths.map(width => ({ wch: width }));

    XLSX.writeFile(wb, `registrations_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const exportToPDF = () => {
    // This would require a PDF library like jsPDF
    alert('PDF export would require additional library setup. Using CSV/Excel for now.');
    exportToCSV();
  };

  const downloadFile = (blob, format) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `registrations_${new Date().toISOString().split('T')[0]}.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportClick = (format) => {
    setExportDialog(false);
    switch (format) {
      case 'csv':
        exportToCSV();
        break;
      case 'excel':
        exportToExcel();
        break;
      case 'pdf':
        exportToPDF();
        break;
      default:
        exportToCSV();
    }
  };

  // Excel-like table component (uses paginatedData)
  const ExcelLikeTable = () => (
    <Box sx={{
      border: '1px solid #e0e0e0',
      borderRadius: 1,
      overflow: 'hidden',
      bgcolor: 'white'
    }}>
      {/* Header */}
      <Box sx={{
        display: 'flex',
        bgcolor: '#f5f5f5',
        borderBottom: '1px solid #e0e0e0',
        py: 1,
        px: 2,
        alignItems: 'center',
        gap: 2
      }}>
        <Box sx={{ flex: 1, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip label={`Total: ${filteredData.length}`} size="small" />
          <Chip label={`Filtered: ${filteredData.length}`} size="small" color="primary" />
        </Box>
        <IconButton size="small" onClick={fetchData}>
          <RefreshIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Column Headers */}
      <Box sx={{
        display: 'grid',
        gridTemplateColumns: '2fr 1.5fr 2fr 1.5fr 1fr',
        bgcolor: '#2196f3',
        color: 'white',
        fontWeight: 'bold',
        borderBottom: '1px solid #e0e0e0'
      }}>
        <Box sx={{ p: 1.5, borderRight: '1px solid rgba(255,255,255,0.1)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            Name
            <IconButton
              size="small"
              sx={{ color: 'white', p: 0.5 }}
              onClick={() => handleSort('name')}
            >
              {sortConfig.key === 'name' && sortConfig.direction === 'asc' ?
                <ArrowUpwardIcon fontSize="small" /> :
                <ArrowDownwardIcon fontSize="small" />
              }
            </IconButton>
          </Box>
        </Box>
        <Box sx={{ p: 1.5, borderRight: '1px solid rgba(255,255,255,0.1)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            Phone
            <IconButton
              size="small"
              sx={{ color: 'white', p: 0.5 }}
              onClick={() => handleSort('phone')}
            >
              {sortConfig.key === 'phone' && sortConfig.direction === 'asc' ?
                <ArrowUpwardIcon fontSize="small" /> :
                <ArrowDownwardIcon fontSize="small" />
              }
            </IconButton>
          </Box>
        </Box>
        <Box sx={{ p: 1.5, borderRight: '1px solid rgba(255,255,255,0.1)' }}>
          Email
        </Box>
        <Box sx={{ p: 1.5, borderRight: '1px solid rgba(255,255,255,0.1)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            Date
            <IconButton
              size="small"
              sx={{ color: 'white', p: 0.5 }}
              onClick={() => handleSort('createdAt')}
            >
              {sortConfig.key === 'createdAt' && sortConfig.direction === 'asc' ?
                <ArrowUpwardIcon fontSize="small" /> :
                <ArrowDownwardIcon fontSize="small" />
              }
            </IconButton>
          </Box>
        </Box>
        <Box sx={{ p: 1.5 }}>
          Status
        </Box>
      </Box>

      {/* Data Rows */}
      <Box sx={{ maxHeight: '500px', overflow: 'auto' }}>
        {paginatedData.map((row, index) => (
          <Box
            key={row._id || row.id || index}
            sx={{
              display: 'grid',
              gridTemplateColumns: '2fr 1.5fr 2fr 1.5fr 1fr',
              borderBottom: '1px solid #f0f0f0',
              bgcolor: index % 2 === 0 ? 'white' : '#fafafa',
              '&:hover': {
                bgcolor: '#e3f2fd'
              }
            }}
          >
            <Box sx={{ p: 1.5, borderRight: '1px solid #f0f0f0' }}>
              {row.name || row.fullName || 'N/A'}
            </Box>
            <Box sx={{ p: 1.5, borderRight: '1px solid #f0f0f0' }}>
              {row.phone || row.phoneNumber || 'N/A'}
            </Box>
            <Box sx={{ p: 1.5, borderRight: '1px solid #f0f0f0' }}>
              {row.email || 'N/A'}
            </Box>
            <Box sx={{ p: 1.5, borderRight: '1px solid #f0f0f0' }}>
              {row.createdAt ? new Date(row.createdAt).toLocaleDateString('en-IN') : 'N/A'}
            </Box>
            <Box sx={{ p: 1.5, display: 'flex', alignItems: 'center' }}>
              <Chip
                label="Active"
                size="small"
                sx={{
                  bgcolor: '#4caf50',
                  color: 'white',
                  fontSize: '0.7rem',
                  height: 24
                }}
              />
            </Box>
          </Box>
        ))}
      </Box>

      {/* Footer */}
      <Box sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        bgcolor: '#f5f5f5',
        p: 1.5,
        borderTop: '1px solid #e0e0e0'
      }}>
        <Typography variant="body2" color="text.secondary">
          Showing {Math.min(filteredData.length, rowsPerPage)} of {filteredData.length} records
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {new Date().toLocaleDateString()}
        </Typography>
      </Box>

      {/* Pagination for Excel view (only show when more than 10 entries) */}
      {filteredData.length > 10 && (
        <TablePagination
          component="div"
          count={filteredData.length}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 25, 50]}
        />
      )}
    </Box>
  );

  if (authChecking) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  const StatCard = ({ title, value, icon: Icon }) => (
    <Card sx={{
      height: '100%',
      boxShadow: 2,
      borderRadius: 2,
      transition: 'all 0.2s',
      '&:hover': { transform: 'translateY(-2px)', boxShadow: 4 }
    }}>
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{
            bgcolor: 'primary.lighter',
            p: 1.5,
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Icon sx={{ color: 'primary.main', fontSize: 28 }} />
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              {title}
            </Typography>
            <Typography variant="h5" fontWeight="bold">
              {value}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <>
      <Navbar />
      <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', py: 3 }}>
        <Container maxWidth="xl">
          {/* Header */}
          <Paper elevation={0} sx={{ p: 3, mb: 3, borderRadius: 2, bgcolor: 'white' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Box>
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                  Registration Dashboard
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Manage and export registration data
                </Typography>
              </Box>

              <Stack direction="row" spacing={1}>
                <ToggleButtonGroup
                  value={viewMode}
                  exclusive
                  onChange={(e, newMode) => newMode && setViewMode(newMode)}
                  size="small"
                >
                  <ToggleButton value="table">
                    <Tooltip title="Table View">
                      <TableChartIcon fontSize="small" />
                    </Tooltip>
                  </ToggleButton>
                  <ToggleButton value="excel">
                    <Tooltip title="Excel-like View">
                      <GridViewIcon fontSize="small" />
                    </Tooltip>
                  </ToggleButton>
                </ToggleButtonGroup>

                <Divider orientation="vertical" flexItem />

                <Tooltip title="Export Options">
                  <Button
                    variant="outlined"
                    startIcon={<DownloadIcon />}
                    onClick={() => setExportDialog(true)}
                    size="small"
                    sx={{ minWidth: 'auto', px: 2 }}
                  >
                    Export
                  </Button>
                </Tooltip>

                <Tooltip title="Refresh">
                  <IconButton onClick={fetchData} size="small">
                    <RefreshIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Logout">
                  <Button
                    variant="outlined"
                    color="error"
                    startIcon={<LogoutIcon />}
                    onClick={handleLogout}
                    size="small"
                    sx={{ minWidth: 'auto', px: 2 }}
                  >
                    Logout
                  </Button>
                </Tooltip>
              </Stack>
            </Box>

            {/* Stats */}
            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid item xs={6} sm={3}>
                <StatCard title="Total" value={stats.total} icon={TrendingUpIcon} />
              </Grid>
              <Grid item xs={6} sm={3}>
                <StatCard title="Today" value={stats.today} icon={TodayIcon} />
              </Grid>
              <Grid item xs={6} sm={3}>
                <StatCard title="This Week" value={stats.week} icon={DateRangeIcon} />
              </Grid>
              <Grid item xs={6} sm={3}>
                <StatCard title="This Month" value={stats.month} icon={CalendarMonthIcon} />
              </Grid>
            </Grid>
          </Paper>

          {/* Filters */}
          <Paper elevation={0} sx={{ p: 2.5, mb: 3, borderRadius: 2, bgcolor: 'white' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
              <FilterIcon color="action" fontSize="small" />
              <Typography variant="subtitle1" fontWeight="medium">
                Filters
              </Typography>
              <Chip
                label={`${filteredData.length} results`}
                size="small"
                color="primary"
                variant="outlined"
              />
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  size="small"
                  label="Search Name"
                  value={filters.name}
                  onChange={(e) => handleFilterChange('name', e.target.value)}
                  placeholder="Enter name..."
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  size="small"
                  label="Search Phone"
                  value={filters.phone}
                  onChange={(e) => handleFilterChange('phone', e.target.value)}
                  placeholder="Enter phone..."
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  label="From Date"
                  value={filters.fromDate}
                  onChange={(e) => handleFilterChange('fromDate', e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  label="To Date"
                  value={filters.toDate}
                  onChange={(e) => handleFilterChange('toDate', e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2, gap: 1 }}>
              <Button
                size="small"
                startIcon={<ClearIcon />}
                onClick={handleClearFilters}
                sx={{ minWidth: 'auto' }}
              >
                Clear
              </Button>
            </Box>
          </Paper>

          {/* Main Content */}
          <Paper elevation={0} sx={{ p: 3, borderRadius: 2, bgcolor: 'white' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" fontWeight="bold">
                {viewMode === 'table' ? 'Recent Registrations' : 'Excel View'}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Chip
                  label={`${filteredData.length} records`}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              </Box>
            </Box>

            {error ? (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            ) : filteredData.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography color="text.secondary">
                  No registrations found
                </Typography>
              </Box>
            ) : viewMode === 'excel' ? (
              <ExcelLikeTable />
            ) : (
              <>
                <TableContainer sx={{ maxHeight: 500, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
                  <Table stickyHeader size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            Name
                            <IconButton size="small" onClick={() => handleSort('name')}>
                              {sortConfig.key === 'name' && sortConfig.direction === 'asc' ?
                                <ArrowUpwardIcon fontSize="small" /> :
                                <ArrowDownwardIcon fontSize="small" />
                              }
                            </IconButton>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            Phone
                            <IconButton size="small" onClick={() => handleSort('phone')}>
                              {sortConfig.key === 'phone' && sortConfig.direction === 'asc' ?
                                <ArrowUpwardIcon fontSize="small" /> :
                                <ArrowDownwardIcon fontSize="small" />
                              }
                            </IconButton>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Email</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            Registration Date
                            <IconButton size="small" onClick={() => handleSort('createdAt')}>
                              {sortConfig.key === 'createdAt' && sortConfig.direction === 'asc' ?
                                <ArrowUpwardIcon fontSize="small" /> :
                                <ArrowDownwardIcon fontSize="small" />
                              }
                            </IconButton>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.50' }}>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {paginatedData.map((row, index) => (
                        <TableRow
                          key={row._id || row.id || index}
                          hover
                          sx={{ '&:nth-of-type(even)': { bgcolor: 'grey.50' } }}
                        >
                          <TableCell>{row.name || row.fullName || 'N/A'}</TableCell>
                          <TableCell>{row.phone || row.phoneNumber || 'N/A'}</TableCell>
                          <TableCell>{row.email || 'N/A'}</TableCell>
                          <TableCell>
                            {row.createdAt ? new Date(row.createdAt).toLocaleString('en-IN') : 'N/A'}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label="Active"
                              size="small"
                              sx={{ bgcolor: '#4caf50', color: 'white' }}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

                {/* Pagination for Table view (only show when more than 10 entries) */}
                {filteredData.length > 10 && (
                  <TablePagination
                    component="div"
                    count={filteredData.length}
                    page={page}
                    onPageChange={(e, newPage) => setPage(newPage)}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={(e) => {
                      setRowsPerPage(parseInt(e.target.value, 10));
                      setPage(0);
                    }}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                  />
                )}
              </>
            )}
          </Paper>
        </Container>
      </Box>
      <Footer />

      {/* Export Dialog */}
      <Dialog open={exportDialog} onClose={() => setExportDialog(false)} maxWidth="xs">
        <DialogTitle>Export Data</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Export {filteredData.length} records as:
          </Typography>
          <Stack spacing={1}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<FileDownloadIcon />}
              onClick={() => handleExportClick('csv')}
              sx={{ justifyContent: 'flex-start' }}
            >
              CSV Format (.csv)
            </Button>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<FileDownloadIcon />}
              onClick={() => handleExportClick('excel')}
              sx={{ justifyContent: 'flex-start' }}
            >
              Excel Format (.xlsx)
            </Button>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<PictureAsPdfIcon />}
              onClick={() => handleExportClick('pdf')}
              sx={{ justifyContent: 'flex-start' }}
            >
              PDF Format (.pdf)
            </Button>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setExportDialog(false)}>Cancel</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
export default AdminReport;