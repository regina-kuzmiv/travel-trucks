"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { FormEvent } from "react";
import css from "./SideBar.module.css";
import { GrClose } from "react-icons/gr";
import type { CampersQueryParams } from "@/types/campers";
import { ImMap2 } from "react-icons/im";

const CampersSidebar = () => {
  const [location, setLocation] = useState("");
  const [form, setForm] = useState<CampersQueryParams["form"]>();
  const [transmission, setTransmission] =
    useState<CampersQueryParams["transmission"]>();
  const [engine, setEngine] = useState<CampersQueryParams["engine"]>();

  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const filters: Partial<CampersQueryParams> = {
      ...(location.trim() && { location: location.trim() }),
      ...(form && { form }),
      ...(transmission && { transmission }),
      ...(engine && { engine }),
    };

    const params = new URLSearchParams(searchParams.toString());

    params.delete("location");
    params.delete("form");
    params.delete("transmission");
    params.delete("engine");
    params.delete("page");

    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        params.set(key, String(value));
      }
    });

    router.push(`/catalog?${params.toString()}`);
  };

  const handleClear = () => {
    setLocation("");
    setForm(undefined);
    setTransmission(undefined);
    setEngine(undefined);

    router.push("/catalog");
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <div className={css.locationGroup}>
        <label htmlFor="location" className={css.filterTitle}>
          Location
        </label>

        <div className={css.inputWrapper}>
          <ImMap2 className={css.locationIcon} />

          <input
            className={css.input}
            id="location"
            name="location"
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Kyiv"
          />
        </div>
      </div>

      <div className={css.filters}>
        <h3 className={css.filtersTitle}>Filters</h3>

        <fieldset className={css.filterGroup}>
          <legend className={css.filterTitle}>Camper form</legend>

          <label className={css.option}>
            <input
              type="radio"
              name="form"
              value="alcove"
              checked={form === "alcove"}
              onChange={() => setForm("alcove")}
            />
            Alcove
          </label>

          <label className={css.option}>
            <input
              type="radio"
              name="form"
              value="panel_van"
              checked={form === "panel_van"}
              onChange={() => setForm("panel_van")}
            />
            Panel van
          </label>

          <label className={css.option}>
            <input
              type="radio"
              name="form"
              value="integrated"
              checked={form === "integrated"}
              onChange={() => setForm("integrated")}
            />
            Fully integrated
          </label>

          <label className={css.option}>
            <input
              type="radio"
              name="form"
              value="semi_integrated"
              checked={form === "semi_integrated"}
              onChange={() => setForm("semi_integrated")}
            />
            Semi-integrated
          </label>
        </fieldset>

        <fieldset className={css.filterGroup}>
          <legend className={css.filterTitle}>Engine</legend>

          <label className={css.option}>
            <input
              type="radio"
              name="engine"
              value="diesel"
              checked={engine === "diesel"}
              onChange={() => setEngine("diesel")}
            />
            Diesel
          </label>

          <label className={css.option}>
            <input
              type="radio"
              name="engine"
              value="petrol"
              checked={engine === "petrol"}
              onChange={() => setEngine("petrol")}
            />
            Petrol
          </label>

          <label className={css.option}>
            <input
              type="radio"
              name="engine"
              value="hybrid"
              checked={engine === "hybrid"}
              onChange={() => setEngine("hybrid")}
            />
            Hybrid
          </label>

          <label className={css.option}>
            <input
              type="radio"
              name="engine"
              value="electric"
              checked={engine === "electric"}
              onChange={() => setEngine("electric")}
            />
            Electric
          </label>
        </fieldset>

        <fieldset className={css.filterGroup}>
          <legend className={css.filterTitle}>Transmission</legend>

          <label className={css.option}>
            <input
              type="radio"
              name="transmission"
              value="automatic"
              checked={transmission === "automatic"}
              onChange={() => setTransmission("automatic")}
            />
            Automatic
          </label>

          <label className={css.option}>
            <input
              type="radio"
              name="transmission"
              value="manual"
              checked={transmission === "manual"}
              onChange={() => setTransmission("manual")}
            />
            Manual
          </label>
        </fieldset>
      </div>

      <div className={css.buttonWrapper}>
        <button type="submit" className={css.submitBtn}>
          Search
        </button>

        <button type="button" className={css.clearBtn} onClick={handleClear}>
          <GrClose />
          Clear filters
        </button>
      </div>
    </form>
  );
};

export default CampersSidebar;
