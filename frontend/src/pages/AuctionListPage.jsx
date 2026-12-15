import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getListings } from "../api";
import { formatPrice } from "../format";
import { useI18n } from "../i18n";

export default function AuctionListPage() {
  const [listings, setListings] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const { t, locale } = useI18n();
  const highlightVehicle = searchParams.get("vehicle");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await getListings();
        if (!cancelled) setListings(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="page">
      <h1>{t("list.title")}</h1>
      <p className="muted">{t("list.lede")}</p>

      {loading && <p>{t("common.loading")}</p>}
      {error && <p className="error">{error}</p>}

      {!loading && listings.length === 0 && (
        <p className="muted">{t("list.empty")}</p>
      )}

      <div className="listing-grid">
        {listings.map((item) => {
          const highlight =
            highlightVehicle && String(item.vehicle_id) === String(highlightVehicle);
          return (
            <Link
              key={item.id}
              to={`/auction/${item.id}`}
              className={`card listing-card ${highlight ? "highlight" : ""}`}
            >
              <h3>
                {item.brand} {item.model}
              </h3>
              <p>
                {item.year} · {item.body_type} · {item.mileage.toLocaleString(locale)} {t("common.km")}
              </p>
              <p className="price">{formatPrice(item.predicted_price, locale, t("common.priceTbd"))}</p>
              <p className="muted small">
                {item.status === "listed" ? t("common.reserved") : t("common.available")}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
