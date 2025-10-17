import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { motion } from 'framer-motion';
import { Map as MapIcon, Navigation, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { servicesAPI, type ServiceLocation } from '@/api/endpoints';
import { useToast } from '@/hooks/use-toast';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 13);
  }, [center, map]);
  return null;
}

export default function Services() {
  const [position, setPosition] = useState<[number, number]>([17.385, 78.4867]); // Hyderabad default
  const [services, setServices] = useState<ServiceLocation[]>([]);
  const [loading, setLoading] = useState(false);
  const [radius, setRadius] = useState('5');
  const { toast } = useToast();

  const fetchNearbyServices = async (lat: number, lng: number, r: number) => {
    setLoading(true);
    try {
      const response = await servicesAPI.getNearby(lat, lng, r);
      setServices(response.data);
      toast({
        title: 'Services Found',
        description: `Found ${response.data.length} healthcare facilities nearby.`,
      });
    } catch (error) {
      toast({
        title: 'Search Failed',
        description: 'Unable to fetch nearby services. Using demo data.',
        variant: 'destructive',
      });
      // Demo data fallback
      setServices([
        { id: '1', name: 'Apollo Hospitals', type: 'Hospital', lat: 17.395, lng: 78.4967, distance: 1.2, address: 'Jubilee Hills' },
        { id: '2', name: 'MedPlus Pharmacy', type: 'Pharmacy', lat: 17.380, lng: 78.4800, distance: 0.8, address: 'Banjara Hills' },
        { id: '3', name: 'Sunrise Diagnostics', type: 'Diagnostic Center', lat: 17.390, lng: 78.4900, distance: 1.5, address: 'Somajiguda' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const newPos: [number, number] = [pos.coords.latitude, pos.coords.longitude];
          setPosition(newPos);
          fetchNearbyServices(newPos[0], newPos[1], parseInt(radius));
        },
        () => {
          toast({
            title: 'Location Access Denied',
            description: 'Using default location (Hyderabad)',
            variant: 'destructive',
          });
          fetchNearbyServices(position[0], position[1], parseInt(radius));
        }
      );
    } else {
      fetchNearbyServices(position[0], position[1], parseInt(radius));
    }
  };

  useEffect(() => {
    handleGetLocation();
  }, []);

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <MapIcon className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold mb-3">Nearby Healthcare Services</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find clinics, pharmacies, and diagnostic centers near you.
            </p>
          </div>

          <Card className="p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search location..."
                  className="w-full"
                />
              </div>
              <Select value={radius} onValueChange={setRadius}>
                <SelectTrigger className="w-full md:w-40">
                  <SelectValue placeholder="Radius" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 km</SelectItem>
                  <SelectItem value="5">5 km</SelectItem>
                  <SelectItem value="10">10 km</SelectItem>
                  <SelectItem value="20">20 km</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={handleGetLocation} className="gap-2" disabled={loading}>
                <Navigation className="w-4 h-4" />
                My Location
              </Button>
              <Button onClick={() => fetchNearbyServices(position[0], position[1], parseInt(radius))} className="gap-2" disabled={loading}>
                <Search className="w-4 h-4" />
                Search
              </Button>
            </div>
          </Card>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card className="p-4 h-[600px] overflow-hidden">
                <MapContainer
                  center={position}
                  zoom={13}
                  style={{ height: '100%', width: '100%', borderRadius: '0.5rem' }}
                >
                  <MapUpdater center={position} />
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  {services.map((service) => (
                    <Marker key={service.id} position={[service.lat, service.lng]}>
                      <Popup>
                        <div className="p-2">
                          <h3 className="font-semibold">{service.name}</h3>
                          <p className="text-sm text-muted-foreground">{service.type}</p>
                          <p className="text-sm">{service.distance}km away</p>
                          {service.address && (
                            <p className="text-xs text-muted-foreground mt-1">{service.address}</p>
                          )}
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </Card>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold">Found Services ({services.length})</h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                {services.map((service) => (
                  <Card key={service.id} className="p-4 hover-lift cursor-pointer">
                    <h3 className="font-semibold mb-1">{service.name}</h3>
                    <p className="text-sm text-primary font-medium mb-1">{service.type}</p>
                    <p className="text-sm text-muted-foreground">{service.distance}km away</p>
                    {service.address && (
                      <p className="text-xs text-muted-foreground mt-2">{service.address}</p>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
