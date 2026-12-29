const CACHE_KEY = "countries-v5";

const toOldFormat = (c) => ({
  name: {
    common: c.names.common,
    official: c.names.official,
    nativeName: c.names.native ?? {},
  },
  capital: (c.capitals ?? []).map((x) => x.name),
  region: c.region ?? "",
  subregion: c.subregion ?? "",
  population: c.population ?? 0,
  area: c.area?.kilometers ?? 0,
  flags: {
    svg: c.flag?.url_svg,
    png: c.flag?.url_png,
    alt: c.flag?.description ?? "",
  },
  currencies: Object.fromEntries(
    (c.currencies ?? []).map((x) => [
      x.code,
      { name: x.name, symbol: x.symbol },
    ]),
  ),
  languages: Object.fromEntries(
    (c.languages ?? []).map((x) => [x.iso639_3 ?? x.bcp47 ?? x.name, x.name]),
  ),
  cca3: c.codes.alpha_3,
});

const fetchCountries = async () => {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) return JSON.parse(cached);

    const response = await fetch("/api/countries");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const countries = data.map(toOldFormat);

    localStorage.setItem(CACHE_KEY, JSON.stringify(countries));
    return countries;
  } catch (error) {
    console.error("Error fetching countries:", error);
    return [];
  }
};

export default fetchCountries;
