const URL = "https://api.restcountries.com/countries/v5";
const FIELDS =
  "names,capitals,region,subregion,population,area,flag,currencies,languages,codes.alpha_3";

export default async function handler(req, res) {
  try {
    const all = [];
    let more = true;
    while (more) {
      const response = await fetch(
        `${URL}?limit=100&offset=${all.length}&response_fields=${FIELDS}`,
        { headers: { Authorization: `Bearer ${process.env.COUNTRIES_KEY}` } },
      );
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const { data } = await response.json();
      all.push(...data.objects);
      more = data.meta.more && data.objects.length > 0;
    }
    res.setHeader(
      "Cache-Control",
      "s-maxage=86400, stale-while-revalidate=86400",
    );
    res.status(200).json(all);
  } catch (error) {
    console.error(error);
    res.status(502).json({ error: "Pays indisponibles" });
  }
}
