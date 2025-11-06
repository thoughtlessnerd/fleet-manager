import { Chip, Link, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import InfoTable from '@/components/InfoTable';
import { useStores } from '@/contexts/StoresContext.jsx';
import clientStore from '@/stores/Client/ClientStore';

const columns = [
  'Client ID',
  'Client Name',
  'Mapped Hub',
  'Contact Person',
  'Contact Number',
  'Status',
];

function ClientTable() {
  const [clients, setClients] = useState([]);

  const statusCategory = {
    Active: 'success',
    Deactivated: 'warning',
  };

  useEffect(() => {
    // Fetch operations data from the store
    clientStore.fetchClients().then(() => {
      const newOps = clientStore.clients?.map((client, i) => [
        client.id,
        client.name,
        client.operation || 'N/A',
        client.contact || 'N/A',
        client.contactNumber,
        client.status || 'Active',
      ]);

      console.log(clientStore.clients);

      setClients(newOps); // Set operations state with the fetched data
    });
  }, [clientStore]);

  // Map over operations directly in the return
  const mappedClients = clients.map((client) =>
    client.map((data, index) => {
      if (columns[index] === 'Client ID') {
        return (
          // <Link key={data} href={`/operations/${data}`} underline="hover">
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
          // </Link>
        );
      }
      if (columns[index] === 'Mapped Hub') {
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
      filterableColumns={['Client Name']}
      sortableColumns={['Client ID']}
      data={mappedClients}
    />
  );
}

export default ClientTable;
