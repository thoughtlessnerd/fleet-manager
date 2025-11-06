import { Chip, Link, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import InfoTable from '@/components/InfoTable';
import { useStores } from '@/contexts/StoresContext.jsx';

const columns = ['Operation ID', 'Operation Name', 'State', 'City', 'Address', 'Status'];

function OperationTable() {
  const { operationStore } = useStores();
  const [operations, setOperations] = useState([]);

  const statusCategory = {
    Active: 'success',
    Deactivated: 'warning',
  };

  useEffect(() => {
    // Fetch operations data from the store
    operationStore.fetchOperations().then(() => {
      const newOps = operationStore.operations.map((operation) => [
        operation.id || 'N/A',
        operation.name,
        operation.state || 'N/A',
        operation.city || 'N/A',
        operation.addressLine1 +
          ', ' +
          (operation.addressLine2 ? operation.addressLine2 + ', ' : '') +
          operation.postalCode,
        operation.status || 'Active',
      ]);

      setOperations(newOps); // Set operations state with the fetched data
    });
  }, [operationStore]);

  // Map over operations directly in the return
  const mappedOperations = operations.map((operation) =>
    operation.map((data, index) => {
      if (columns[index] === 'Operation ID') {
        return (
          <Link key={data} href={`/operations/${data}`} underline="hover">
            <Typography
              key={data}
              variant="body1"
              sx={{
                color: 'primary.main',
                cursor: 'pointer',
                '&:hover': {
                  textDecoration: 'underline',
                },
              }}
            >
              {data}
            </Typography>
          </Link>
        );
      }
      if (columns[index] === 'Address') {
        return (
          <Typography key={data} variant="body1">
            {data}
          </Typography>
        );
      }

      if (columns[index] === 'Status') {
        return (
          <Chip
            key={data}
            sx={{
              textTransform: 'capitalize',
              borderRadius: '0.5rem',
              width: '100%',
              backgroundColor: `primary.${statusCategory[data]}Light`,
              color: `primary.${statusCategory[data]}`,
            }}
            label={data}
          />
        );
      }

      return (
        <Typography key={data} variant="body1">
          {data}
        </Typography>
      );
    })
  );

  return (
    <InfoTable
      columns={columns}
      filterableColumns={['Operation Name', 'State', 'City']}
      sortableColumns={['Operation ID']}
      data={mappedOperations}
    />
  );
}

export default OperationTable;
