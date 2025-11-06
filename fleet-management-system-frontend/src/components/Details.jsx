import {
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
} from '@mui/material';

function Details({ details, colCount, direction = 'column' }) {
  let dataCount = Object.keys(details.data).length;
  let rowCount = Math.ceil(dataCount / colCount);

  let dataEntries = Object.entries(details.data);

  let mappedData;

  if (direction == 'row') {
    mappedData = Object.entries(details.data).map(([key, value], index) => {
      return (
        <TableRow key={index}>
          <TableCell>
            <Stack direction="column" spacing={1}>
              <Typography variant="caption" color="textSecondary">
                {key}:
              </Typography>
              <Typography variant="body1">{value}</Typography>
            </Stack>
          </TableCell>
        </TableRow>
      );
    });
  } else {
    mappedData = Array.from({ length: rowCount }, (_, rowIndex) => (
      <TableRow key={rowIndex}>
        {dataEntries
          .slice(rowIndex * colCount, rowIndex * colCount + colCount) // Get the appropriate slice for this row
          .map(([key, value], cellIndex) => (
            <TableCell key={key}>
              <Stack direction="column" spacing={1}>
                <Typography variant="caption" color="textSecondary">
                  {key}:
                </Typography>
                <Typography variant="body1">{value}</Typography>
              </Stack>
            </TableCell>
          ))}
        {/* Add empty cells if there are fewer cells in this row */}
        {Array.from({
          length:
            colCount -
            dataEntries.slice(rowIndex * colCount, rowIndex * colCount + colCount).length,
        }).map((_, emptyCellIndex) => (
          <TableCell key={`empty-${rowIndex}-${emptyCellIndex}`} />
        ))}
      </TableRow>
    ));
  }

  return (
    <Stack direction="column" bgcolor={'primary.white'} p={2} spacing={2}>
      <Typography variant="h6" component="h1">
        {details.title}
      </Typography>

      <TableContainer>
        <Table>
          <TableBody>{mappedData}</TableBody>
        </Table>
      </TableContainer>
    </Stack>
  );
}

const DataGrid = ({ data, colCount }) => {
  if (!data || Object.keys(data).length === 0) {
    return <Typography>No data available</Typography>;
  }

  // Convert object entries into an array
  const dataEntries = Object.entries(data);

  // Calculate the number of rows based on the colCount
  const rowCount = Math.ceil(dataEntries.length / colCount);

  // Create rows with the specified number of columns
  const rows = Array.from({ length: rowCount }, (_, rowIndex) => {
    return (
      <Stack key={rowIndex} direction="row" spacing={4} sx={{ width: '100%' }}>
        {dataEntries
          .slice(rowIndex * colCount, rowIndex * colCount + colCount)
          .map(([key, value]) => (
            <Stack key={key} direction="column" sx={{ width: `${100 / colCount}%` }}>
              <Typography variant="caption" color="text.secondary">
                {key}
              </Typography>
              <Typography variant="body1">{value}</Typography>
            </Stack>
          ))}
      </Stack>
    );
  });

  return <Stack spacing={2}>{rows}</Stack>;
};

export default Details;
