import React, { useRef, useEffect, useState, useCallback } from 'react';
import './Map.css';
import '@tomtom-international/web-sdk-maps/dist/maps.css';
import * as ttmaps from '@tomtom-international/web-sdk-maps';
import tt from '@tomtom-international/web-sdk-services';
import { Search, LocationOn } from '@mui/icons-material';
import { Autocomplete, Stack, Typography } from '@mui/material';
import debounce from 'lodash/debounce';
import InputBase from '@mui/material/InputBase';

function Map({ interactive = true, onPositionChange, sx = {} }) {
  const mapElement = useRef();
  const [query, setQuery] = useState('');
  const [result, setResult] = useState([]);
  const [mapLongitude, setMapLongitude] = useState(null);
  const [mapLatitude, setMapLatitude] = useState(null);
  const [marker, setMarker] = useState(null);
  const map = mapElement.current;

  useEffect(() => {
    const _map = ttmaps.map({
      key: 'pr8zIB21ZpFeJnXiIRzxcPGeo7kpoJDu',
      container: 'map-area',
      center: [mapLongitude, mapLatitude],
      zoom: 15,
      pitch: 40,
      interactive,
      stylesVisibility: {
        poi: false,
        trafficFlow: false,
        trafficIncidents: false,
        map: true,
      },
    });

    mapElement.current = _map;

    _map.on('click', (e) => {
      const { lngLat } = e;

      setMapLongitude(lngLat.lng);
      setMapLatitude(lngLat.lat);
      // eslint-disable-next-line no-use-before-define
      moveMapTo([lngLat.lng, lngLat.lat]);
    });

    return () => {
      _map.remove();
    };
  }, []);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setMapLongitude(position.coords.longitude);
        setMapLatitude(position.coords.latitude);
      },
      (error) => {
        alert(error.message);
      }
    );
  }, []);

  useEffect(() => {
    if (mapLongitude && mapLatitude) {
      map.setCenter([mapLongitude, mapLatitude]);
      onPositionChange?.({ lat: mapLatitude, lng: mapLongitude });

      if (!marker) {
        const el = document.createElement('div');

        el.className = 'custom-marker';
        const newMarker = new ttmaps.Marker({
          element: el,
          draggable: true,
        })
          .setLngLat([mapLongitude, mapLatitude])
          .addTo(map);

        newMarker.on('dragend', (e) => {
          const { lng, lat } = e.target.getLngLat();

          setMapLongitude(lng);
          setMapLatitude(lat);
        });

        newMarker.on('dragstart', () => {
          map.dragPan.disable();
        });
        newMarker.on('dragend', () => {
          map.dragPan.enable();
        });

        setMarker(newMarker);
      } else {
        marker.setLngLat([mapLongitude, mapLatitude]);
      }
    }
  }, [mapLongitude, mapLatitude, marker]);

  const moveMapTo = (newLoc) => {
    map?.flyTo({
      center: newLoc,
      zoom: 15,
    });

    if (marker) {
      marker.setLngLat(newLoc);
    } else {
      const el = document.createElement('div');

      el.className = 'custom-marker';
      const newMarker = new ttmaps.Marker({ element: el, draggable: true })
        .setLngLat(newLoc)
        .addTo(map);

      newMarker.on('dragend', (e) => {
        const { lng, lat } = e.target.getLngLat();

        setMapLongitude(lng);
        setMapLatitude(lat);
      });

      newMarker.on('dragstart', () => {
        map.dragPan.disable();
      });
      newMarker.on('dragend', () => {
        map.dragPan.enable();
      });

      setMarker(newMarker);
    }
  };

  const debouncedFuzzySearch = useCallback(
    debounce((_query) => {
      if (_query) {
        tt.services
          .fuzzySearch({
            key: 'pr8zIB21ZpFeJnXiIRzxcPGeo7kpoJDu',
            query: _query,
          })
          .then((res) => {
            const amendRes = res.results;

            setResult(amendRes);
          })
          .catch((err) => {
            console.log(err);
          });
      } else {
        setResult([]);
      }
    }, 200),
    []
  );

  const handleInputChange = (event, newInputValue) => {
    setQuery(newInputValue);
    debouncedFuzzySearch(newInputValue);
  };

  const handleSelect = (event, value) => {
    if (value && value.position) {
      moveMapTo([value.position.lng, value.position.lat]);
      setMapLongitude(value.position.lng);
      setMapLatitude(value.position.lat);
      console.log('Map:', value);
      onPositionChange?.({ lat: mapLatitude, lng: mapLongitude, address: value.address });
    }
  };

  return (
    <div id="map-area" style={sx}>
      <div className="control">
        <Stack direction="column" gap={1} alignItems="center">
          <Typography variant="h6">Set Marker on your Operational Location*</Typography>
          <Autocomplete
            sx={{ minWidth: '400px' }}
            freeSolo
            disableClearable
            inputValue={query}
            onInputChange={handleInputChange}
            onChange={handleSelect}
            options={result}
            getOptionLabel={(option) => option.address?.freeformAddress || ''}
            renderInput={({ InputLabelProps, InputProps, ...rest }) => (
              <Stack
                sx={{
                  borderRadius: 60,
                  padding: '10px 20px',
                  border: '1px solid #0047BA',
                  background: 'rgba(255, 255, 255, 0.60)',
                  color: 'black',
                }}
              >
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Search />
                  <InputBase placeholder="Search Location" {...InputProps} {...rest} />
                  <LocationOn onClick={() => moveMapTo([mapLongitude, mapLatitude])} />
                </Stack>
              </Stack>
            )}
          />
        </Stack>
      </div>
    </div>
  );
}

export default Map;
