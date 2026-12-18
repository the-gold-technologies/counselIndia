import { fetchFromAdmin } from "./apiClient";

/**
 * Country / state / city lists for location dropdowns, served by the admin API.
 * Ids follow the countries-states-cities dataset (India = 101). Each call
 * throws on failure, so callers can fall back to their built-in lists.
 */
export interface LocationOption {
  id: number;
  name: string;
}

export interface CountryLocationOption extends LocationOption {
  /** Dial code with a leading "+", e.g. "+91"; empty when unknown. */
  phonecode: string;
}

function withPlus(code: string | null | undefined): string {
  if (!code) return "";
  return code.startsWith("+") ? code : `+${code}`;
}

/**
 * Countries the website's forms offer. The old counselindia.com API only ever
 * returned India, so the forms keep doing the same. Add ids here to offer more.
 */
const ALLOWED_COUNTRY_IDS = new Set<number>([101]);

export async function getCountries(): Promise<CountryLocationOption[]> {
  const res = await fetchFromAdmin<CountryLocationOption[]>("/api/locations/countries");
  return (res.data || [])
    .filter((c) => ALLOWED_COUNTRY_IDS.has(Number(c.id)))
    .map((c) => ({ ...c, phonecode: withPlus(c.phonecode) }));
}

export async function getStates(countryId: string | number): Promise<LocationOption[]> {
  const res = await fetchFromAdmin<LocationOption[]>(
    `/api/locations/countries/${encodeURIComponent(String(countryId))}/states`
  );
  return res.data || [];
}

export async function getCities(stateId: string | number): Promise<LocationOption[]> {
  const res = await fetchFromAdmin<LocationOption[]>(
    `/api/locations/states/${encodeURIComponent(String(stateId))}/cities`
  );
  return res.data || [];
}
