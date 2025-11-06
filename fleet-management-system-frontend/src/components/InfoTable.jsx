import { SortOutlined, FilterAltOutlined } from '@mui/icons-material';
import {
  FormControl,
  IconButton,
  MenuItem,
  Paper,
  Popover,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useMemo, useState } from 'react';

function InfoTable({ columns, filterableColumns, sortableColumns, data }) {
  const [filters, setFilters] = useState({});
  const [sortConfig, setSortConfig] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [currentFilterColumn, setCurrentFilterColumn] = useState(null);

  const handleSort = (column) => {
    let direction = 'ascending';

    if (sortConfig && sortConfig.key === column && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key: column, direction });
  };

  const sortedData = useMemo(() => {
    if (sortConfig !== null) {
      return [...data].sort((a, b) => {
        const aContent = a[columns.indexOf(sortConfig.key)].props.children;
        const bContent = b[columns.indexOf(sortConfig.key)].props.children;

        if (aContent < bContent) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aContent > bContent) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }

        return 0;
      });
    }

    return data;
  }, [data, sortConfig, columns]);

  const handleFilterClick = (event, column) => {
    setAnchorEl(event.currentTarget);
    setCurrentFilterColumn(column);
  };

  const handleFilterClose = () => {
    setAnchorEl(null);
    setCurrentFilterColumn(null);
  };

  const handleFilterChange = (column, value) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      [column]: value,
    }));
    handleFilterClose();
  };

  const filteredData = sortedData.filter((row) =>
    Object.entries(filters).every(
      ([column, value]) => value === '' || row[columns.indexOf(column)].props.children === value
    )
  );

  return (
    <TableContainer
      sx={{
        borderRadius: '1rem',
        overflow: 'hidden',
      }}
      component={Paper}
      variant="outlined"
    >
      <Table>
        <TableHead
          sx={{
            backgroundColor: 'primary.gray',
          }}
        >
          <TableRow>
            {columns.map((column, key) => (
              <TableCell
                sx={{
                  color: 'primary.textDark',
                  textTransform: 'capitalize',
                  textAlign: 'left',
                  fontSize: '1rem',
                  px: { xs: 2, sm: 3 },
                }}
                key={key}
              >
                <Stack direction="row" gap="0.4rem" alignItems="center">
                  {column}
                  {filterableColumns && filterableColumns.includes(column) && (
                    <>
                      <IconButton
                        onClick={(e) => handleFilterClick(e, column)}
                        sx={{
                          backgroundColor: filters[column] ? 'primary.main' : 'transparent',
                          color: filters[column] ? 'primary.white' : 'inherit',
                          padding: '4px',
                        }}
                      >
                        <FilterAltOutlined sx={{ fontSize: '18px' }} />
                      </IconButton>
                      <Popover
                        open={Boolean(anchorEl) && currentFilterColumn === column}
                        anchorEl={anchorEl}
                        onClose={handleFilterClose}
                        anchorOrigin={{
                          vertical: 'bottom',
                          horizontal: 'left',
                        }}
                      >
                        <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
                          <Select
                            value={filters[column] || ''}
                            onChange={(e) => handleFilterChange(column, e.target.value)}
                            displayEmpty
                          >
                            <MenuItem value="">
                              <Typography variant="body2" color="textSecondary">
                                All
                              </Typography>
                            </MenuItem>
                            {[
                              ...new Set(
                                data.map((row) => row[columns.indexOf(column)].props.children)
                              ),
                            ].map((option, idx) => (
                              <MenuItem key={idx} value={option}>
                                {option}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Popover>
                    </>
                  )}
                  {sortableColumns && sortableColumns.includes(column) && (
                    <IconButton
                      onClick={() => handleSort(column)}
                      sx={{
                        backgroundColor:
                          sortConfig?.key === column && sortConfig?.direction
                            ? 'primary.main'
                            : 'transparent',
                        color:
                          sortConfig?.key === column && sortConfig?.direction
                            ? 'primary.white'
                            : 'inherit',
                        padding: '4px',
                      }}
                    >
                      <SortOutlined sx={{ fontSize: '18px' }} />
                    </IconButton>
                  )}
                </Stack>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredData.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {columns.map((column, colIndex) => (
                <TableCell
                  sx={{
                    fontSize: '0.9rem',
                    px: { xs: 2, sm: 3 },
                  }}
                  key={colIndex}
                >
                  {row[colIndex]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default InfoTable;
