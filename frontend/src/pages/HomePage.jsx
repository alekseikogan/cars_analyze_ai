import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getListings } from "../api";
import { formatPrice } from "../format";
import { useI18n } from "../i18n";

export default function HomePage() {
  const [listings, setListings] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const { t, locale } = useI18n();

  useEffect(() => {
    let cancelled = false;
    getListings()
      .then((data) => {
        if (!cancelled) setListings(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const available = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return listings.filter((item) => {
      if (item.status !== "ready_for_sale") return false;
      if (!needle) return true;
      const haystack = `${item.brand} ${item.model} ${item.year} ${item.body_type} ${item.color || ""}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [listings, query]);

  return (
    <div className="page home">
      <section className="hero">
        <p className="eyebrow">{t("home.eyebrow")}</p>
        <h1>{t("home.title")}</h1>
        <p className="lede">{t("home.lede")}</p>
        <label className="search-field">
          <span className="sr-only">{t("home.search")}</span>
          <input
            value={query}
            placeholder={t("home.searchPlaceholder")}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </section>

      {loading && <p className="muted">{t("home.loading")}</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <p className="muted count-line">{t("home.count", { n: available.length })}</p>
      )}

      <div className="listing-grid">
        {available.map((item) => (
          <Link key={item.id} to={`/auction/${item.id}`} className="card listing-card">
            <div className="swatch" aria-hidden="true">
              <span>{item.brand.slice(0, 1)}</span>
            </div>
            <h3>
              {item.brand} {item.model}
            </h3>
            <p className="muted">
              {item.year} · {item.body_type} · {item.mileage.toLocaleString(locale)} {t("common.km")}
            </p>
            <p className="price">{formatPrice(item.predicted_price, locale, t("common.priceTbd"))}</p>
            <p className="badge">{t("common.available")}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
