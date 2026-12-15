import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SearchSelect from "../components/SearchSelect";
import { BRANDS, CARS } from "../data/cars";
import { BODY_TYPES, COLORS, YEARS } from "../data/options";
import { useI18n } from "../i18n";
import { createVehicle, getListingByVehicle, getVehicle } from "../api";

const emptyForm = {
  brand: "",
  model: "",
  year: YEARS[0],
  body_type: BODY_TYPES[0],
  mileage: "",
  color: "",
};

export default function EvaluatePage() {
  const { t } = useI18n();
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [vehicleId, setVehicleId] = useState(null);
  const [status, setStatus] = useState(null);
  const [auctionListingId, setAuctionListingId] = useState(null);

  const models = useMemo(() => {
    if (!form.brand || !CARS[form.brand]) return [];
    return CARS[form.brand];
  }, [form.brand]);

  useEffect(() => {
    if (!vehicleId) return undefined;
    if (status === "ready" || status === "failed") return undefined;

    let cancelled = false;

    async function tick() {
      try {
        const vehicle = await getVehicle(vehicleId);
        if (cancelled) return;
        setStatus(vehicle.status);

        if (vehicle.status === "ready") {
          try {
            const listing = await getListingByVehicle(vehicleId);
            if (!cancelled) setAuctionListingId(listing.id);
          } catch {
            // listing may appear a second later
          }
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      }
    }

    tick();
    const timer = setInterval(tick, 2000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [vehicleId, status]);

  // keep trying to resolve listing after ready
  useEffect(() => {
    if (status !== "ready" || auctionListingId) return undefined;
    let cancelled = false;
    const timer = setInterval(async () => {
      try {
        const listing = await getListingByVehicle(vehicleId);
        if (!cancelled) {
          setAuctionListingId(listing.id);
          clearInterval(timer);
        }
      } catch {
        // wait
      }
    }, 2000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [status, auctionListingId, vehicleId]);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setAuctionListingId(null);

    if (!form.brand || !form.model) {
      setError(t("eval.errBrand"));
      return;
    }

    const mileage = Number(form.mileage);
    if (!Number.isFinite(mileage) || mileage < 0) {
      setError(t("eval.errMileage"));
      return;
    }

    setSubmitting(true);
    try {
      const result = await createVehicle({
        brand: form.brand,
        model: form.model,
        year: Number(form.year),
        mileage,
        color: form.color || null,
        body_type: form.body_type,
      });
      setVehicleId(result.id);
      setStatus("created");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page evaluate">
      <h1>{t("eval.title")}</h1>
      <p className="muted">{t("eval.lede")}</p>

      <form className="card form" onSubmit={onSubmit}>
        <SearchSelect
          label={t("eval.brand")}
          value={form.brand}
          options={BRANDS}
          placeholder={t("eval.brandPlaceholder")}
          required
          onChange={(brand) =>
            setForm((prev) => ({ ...prev, brand, model: "" }))
          }
        />

        <SearchSelect
          label={t("eval.model")}
          value={form.model}
          options={models}
          placeholder={form.brand ? t("eval.modelPlaceholder") : t("eval.modelPickBrand")}
          disabled={!form.brand}
          required
          onChange={(model) => setForm((prev) => ({ ...prev, model }))}
        />

        <label className="field">
          <span>{t("eval.year")}</span>
          <select
            value={form.year}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, year: Number(e.target.value) }))
            }
          >
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>{t("eval.body")}</span>
          <select
            value={form.body_type}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, body_type: e.target.value }))
            }
          >
            {BODY_TYPES.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>{t("eval.mileage")}</span>
          <input
            type="number"
            min="0"
            required
            value={form.mileage}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, mileage: e.target.value }))
            }
          />
        </label>

        <label className="field">
          <span>{t("eval.color")}</span>
          <select
            value={form.color}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, color: e.target.value }))
            }
          >
            <option value="">—</option>
            {COLORS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn primary" disabled={submitting}>
          {submitting ? t("eval.submitting") : t("eval.submit")}
        </button>
      </form>

      {vehicleId && (
        <div className="card status-box">
          <h2>{t("eval.statusTitle", { id: vehicleId })}</h2>
          <ol className="steps">
            <li className={status ? "done" : ""}>{t("eval.stepAccepted")}</li>
            <li
              className={
                status === "processing" || status === "ready"
                  ? "done"
                  : status === "failed"
                    ? "fail"
                    : ""
              }
            >
              {t("eval.stepProcessing")}
            </li>
            <li className={status === "ready" ? "done" : status === "failed" ? "fail" : ""}>
              {t("eval.stepReady")}
            </li>
          </ol>
          <p>
            {t("eval.now")} <strong>{status ? t(`status.${status}`) : "—"}</strong>
          </p>
          {status === "ready" && (
            <p>
              {auctionListingId ? (
                <Link className="btn primary" to={`/auction/${auctionListingId}`}>
                  {t("eval.open")}
                </Link>
              ) : (
                <span className="muted">{t("eval.waitListing")}</span>
              )}
            </p>
          )}
          {status === "failed" && (
            <p className="error">{t("eval.failed")}</p>
          )}
        </div>
      )}
    </div>
  );
}
