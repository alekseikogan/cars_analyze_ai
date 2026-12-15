import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getListing, reserveListing } from "../api";
import { useAuth } from "../auth";
import { formatPrice } from "../format";
import { useI18n } from "../i18n";

export default function AuctionDetailPage() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reserving, setReserving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalText, setModalText] = useState("");
  const { user } = useAuth();
  const { t, locale } = useI18n();

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await getListing(id);
        if (!cancelled) setListing(data);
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
  }, [id]);

  async function onReserve() {
    setReserving(true);
    setError("");
    try {
      const result = await reserveListing(id);
      setListing(result.listing);
      setModalText(t("detail.reserved"));
      setModalOpen(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setReserving(false);
    }
  }

  if (loading) {
    return (
      <div className="page">
        <p>{t("detail.loading")}</p>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="page">
        <p className="error">{error || t("detail.notFound")}</p>
        <Link to="/auction">{t("detail.backToList")}</Link>
      </div>
    );
  }

  const isAvailable = listing.status === "ready_for_sale";
  const canReserve = isAvailable && user?.role === "auction_manager";

  return (
    <div className="page">
      <p>
        <Link to="/auction">{t("detail.back")}</Link>
      </p>

      <div className="card detail">
        <h1>
          {listing.brand} {listing.model}
        </h1>
        <dl className="details">
          <div>
            <dt>{t("detail.year")}</dt>
            <dd>{listing.year}</dd>
          </div>
          <div>
            <dt>{t("detail.body")}</dt>
            <dd>{listing.body_type}</dd>
          </div>
          <div>
            <dt>{t("detail.mileage")}</dt>
            <dd>{listing.mileage.toLocaleString(locale)} {t("common.km")}</dd>
          </div>
          <div>
            <dt>{t("detail.color")}</dt>
            <dd>{listing.color || "—"}</dd>
          </div>
          <div>
            <dt>{t("detail.price")}</dt>
            <dd className="price">{formatPrice(listing.predicted_price, locale, t("common.priceTbd"))}</dd>
          </div>
          <div>
            <dt>{t("detail.confidence")}</dt>
            <dd>
              {listing.confidence != null
                ? `${Math.round(listing.confidence * 100)}%`
                : "—"}
            </dd>
          </div>
          <div>
            <dt>{t("detail.status")}</dt>
            <dd>
              {listing.status === "listed" ? t("common.reserved") : t("detail.availableToReserve")}
            </dd>
          </div>
        </dl>

        {error && <p className="error">{error}</p>}

        {canReserve ? (
          <button type="button" className="btn primary" disabled={reserving} onClick={onReserve}>
            {reserving ? t("detail.reserving") : t("detail.reserve")}
          </button>
        ) : isAvailable ? (
          <p className="muted">
            {user
              ? t("detail.managerOnly")
              : t("detail.loginAsManager")}
          </p>
        ) : (
          <button type="button" className="btn" disabled>
            {t("detail.alreadyReserved")}
          </button>
        )}
      </div>

      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <h2>{t("detail.done")}</h2>
            <p>{modalText}</p>
            <p className="muted">
              {listing.brand} {listing.model}, {listing.year}
            </p>
            <button
              type="button"
              className="btn primary"
              onClick={() => setModalOpen(false)}
            >
              {t("detail.ok")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
