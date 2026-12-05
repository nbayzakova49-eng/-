/// <reference types="google.maps" />
import { useEffect, useRef, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Clock, ExternalLink, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { Language, LocalizedContent } from '../data/associationData';

interface OfficeMapSectionProps {
  content: LocalizedContent;
  language: Language;
}

interface ResolvedPlace {
  lat: number;
  lng: number;
  formattedAddress?: string;
}

const OFFICE_SEARCH_QUERIES = [
  'с. Кочкор, ул. Б. Исакеева 25, Кыргызстан',
  'ул. Исакеева, Кочкор, Кыргызстан',
  'Кочкор, Кыргызстан',
];

function isQuotaError(err: unknown): boolean {
  const message =
    err instanceof Error ? err.message : typeof err === 'string' ? err : '';
  return (
    message.includes('RESOURCE_EXHAUSTED') ||
    message.includes('OVER_QUERY_LIMIT') ||
    message.includes('429') ||
    message.includes('Quota')
  );
}

interface MapCanvasProps {
  content: LocalizedContent;
  resolvedPlace: ResolvedPlace | null;
  onResolvePlace: (place: ResolvedPlace) => void;
  onMapError: () => void;
  focusTrigger: number;
}

function OfficeMapCanvas({
  content,
  resolvedPlace,
  onResolvePlace,
  onMapError,
  focusTrigger,
}: MapCanvasProps) {
  const placesLib = useMapsLibrary('places');
  const map = useMap();
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, markerEl] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<boolean>(false);
  const onResolveRef = useRef(onResolvePlace);
  const onErrorRef = useRef(onMapError);

  useEffect(() => {
    onResolveRef.current = onResolvePlace;
    onErrorRef.current = onMapError;
  }, [onResolvePlace, onMapError]);

  useEffect(() => {
    if (
      loadingStatus === APILoadingStatus.AUTH_FAILURE ||
      loadingStatus === APILoadingStatus.FAILED
    ) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      onErrorRef.current();
    }
  }, [loadingStatus]);

  useEffect(() => {
    if (!placesLib) return;
    const requestKey = OFFICE_SEARCH_QUERIES[0];
    if (lastFetchedKeyRef.current === requestKey || inFlightRef.current) return;

    inFlightRef.current = true;
    let cancelled = false;

    const lookupOffice = async () => {
      try {
        for (const query of OFFICE_SEARCH_QUERIES) {
          const { places } = await placesLib.Place.searchByText({
            textQuery: query,
            fields: ['displayName', 'formattedAddress', 'location'],
            maxResultCount: 1,
            region: 'kg',
            internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
          } as Parameters<typeof placesLib.Place.searchByText>[0]);

          const first = places?.[0];
          if (first?.location) {
            if (!cancelled) {
              lastFetchedKeyRef.current = requestKey;
              onResolveRef.current({
                lat: first.location.lat(),
                lng: first.location.lng(),
                formattedAddress: first.formattedAddress ?? undefined,
              });
            }
            return;
          }
        }
        if (!cancelled) {
          lastFetchedKeyRef.current = requestKey;
          onErrorRef.current();
        }
      } catch (err) {
        if (!cancelled) {
          lastFetchedKeyRef.current = requestKey;
          if (isQuotaError(err)) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          onErrorRef.current();
        }
      } finally {
        inFlightRef.current = false;
      }
    };

    void lookupOffice();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  useEffect(() => {
    if (!map || !resolvedPlace || focusTrigger === 0) return;
    map.panTo({ lat: resolvedPlace.lat, lng: resolvedPlace.lng });
    map.setZoom(16);
    setInfoOpen(true);
  }, [map, resolvedPlace, focusTrigger]);

  if (!resolvedPlace) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-100 text-sm text-slate-500 p-6">
        {content.locationSection.loadingText}
      </div>
    );
  }

  const mapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'с. Кочкор, ул. Б. Исакеева 25, Кыргызстан'
  )}`;

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={{ lat: resolvedPlace.lat, lng: resolvedPlace.lng }}
      defaultZoom={16}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="w-full h-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: resolvedPlace.lat, lng: resolvedPlace.lng }}
        onClick={() => setInfoOpen(true)}
        title={content.locationSection.markerTitle}
      >
        <Pin
          background="#1e40af"
          borderColor="#1e3a8a"
          glyphColor="#ffffff"
        />
      </AdvancedMarker>

      {infoOpen && markerEl && (
        <InfoWindow
          anchor={markerEl}
          maxWidth={280}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 space-y-1.5 text-slate-900">
            <div className="text-sm font-bold leading-snug">
              {content.brandFull}
            </div>
            <div className="text-xs text-slate-700">
              {content.locationSection.addressValue}
            </div>
            <div className="text-xs text-slate-500">
              {content.locationSection.hoursValue}
            </div>
            <a
              href={mapsExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block pt-1 text-xs font-semibold text-blue-800 hover:underline"
            >
              {content.locationSection.openInMapsBtn}
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function OfficeMapSection({
  content,
  language,
}: OfficeMapSectionProps) {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(
    null
  );
  const [mapError, setMapError] = useState(false);
  const [focusTrigger, setFocusTrigger] = useState(0);

  const mapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'с. Кочкор, ул. Б. Исакеева 25, Кыргызстан'
  )}`;

  return (
    <section
      id="location"
      className="py-16 lg:py-24 bg-white border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Address & Office Information */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-blue-800 mb-2">
                  {content.locationSection.kicker}
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3"
                  style={{ textWrap: 'balance' }}
                >
                  {content.locationSection.heading}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {content.locationSection.description}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-200 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-blue-800 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      {content.locationSection.addressLabel}
                    </div>
                    <div className="font-semibold text-slate-900">
                      {content.locationSection.addressValue}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-4 h-4 text-blue-800 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      {content.locationSection.hoursLabel}
                    </div>
                    <div className="text-slate-800">
                      {content.locationSection.hoursValue}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-blue-800 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      {content.locationSection.phoneLabel}
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <a href="https://wa.me/996772244459" target="_blank" rel="noopener noreferrer" className="font-mono font-medium text-slate-900 hover:text-blue-800 tabular-nums whitespace-nowrap">+996 772 244 459</a>
                      <a href="https://wa.me/996708501411" target="_blank" rel="noopener noreferrer" className="font-mono font-medium text-slate-900 hover:text-blue-800 tabular-nums whitespace-nowrap">+996 708 501 411</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-blue-800 shrink-0 mt-1" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-500">Email</div>
                    <a href="mailto:kochkorbusinnesassociation@gmail.com" className="font-medium text-slate-900 hover:text-blue-800 break-all">kochkorbusinnesassociation@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-3">
              {resolvedPlace && !mapError && (
                <button
                  type="button"
                  onClick={() => setFocusTrigger((n) => n + 1)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-800"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>{content.locationSection.recenterBtn}</span>
                </button>
              )}

              <a
                href={mapsExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:border-blue-800 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-800"
              >
                <span>{content.locationSection.openInMapsBtn}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Google Map */}
          <div className="lg:col-span-7">
            <div className="h-[380px] sm:h-[440px] lg:h-full min-h-[420px] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!apiKey ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-sm text-slate-600 space-y-2">
                  <MapPin className="w-7 h-7 text-slate-400" aria-hidden="true" />
                  <p className="font-semibold text-slate-800">
                    {content.locationSection.addressValue}
                  </p>
                  <p className="text-xs text-slate-500 max-w-sm">
                    {content.locationSection.noKeyText}
                  </p>
                  <a
                    href={mapsExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-blue-800 border border-slate-300 bg-white rounded-lg hover:border-blue-800"
                  >
                    <span>{content.locationSection.openInMapsBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              ) : mapError ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-sm text-slate-600 space-y-3">
                  <MapPin className="w-7 h-7 text-slate-400" aria-hidden="true" />
                  <p className="font-semibold text-slate-800">
                    {content.locationSection.addressValue}
                  </p>
                  <p className="text-xs text-slate-500 max-w-sm">
                    {content.locationSection.errorText}
                  </p>
                  <a
                    href={mapsExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-blue-800 border border-slate-300 bg-white rounded-lg hover:border-blue-800"
                  >
                    <span>{content.locationSection.openInMapsBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              ) : (
                <APIProvider
                  apiKey={apiKey}
                  language={language === 'ky' ? 'ru' : language}
                  region="KG"
                  libraries={['places', 'marker']}
                >
                  <OfficeMapCanvas
                    content={content}
                    resolvedPlace={resolvedPlace}
                    onResolvePlace={setResolvedPlace}
                    onMapError={() => setMapError(true)}
                    focusTrigger={focusTrigger}
                  />
                </APIProvider>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
