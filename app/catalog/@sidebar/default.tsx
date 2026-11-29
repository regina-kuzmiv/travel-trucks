"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { FormEvent } from "react";
import css from "./SideBar.module.css";
import type { CampersQueryParams } from "@/types/campers";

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

    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        params.set(key, String(value));
      }
    });

    router.push(`/catalog?${params.toString()}`);
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <label htmlFor="location">Location</label>

      <input
        id="location"
        name="location"
        type="text"
        value={location}
        onChange={(event) => setLocation(event.target.value)}
        placeholder="City"
      />

      <fieldset>
        <legend>Vehicle type</legend>

        <label>
          <input
            type="radio"
            name="form"
            value="alcove"
            checked={form === "alcove"}
            onChange={() => setForm("alcove")}
          />
          Alcove
        </label>

        <label>
          <input
            type="radio"
            name="form"
            value="panel_van"
            checked={form === "panel_van"}
            onChange={() => setForm("panel_van")}
          />
          Panel van
        </label>

        <label>
          <input
            type="radio"
            name="form"
            value="integrated"
            checked={form === "integrated"}
            onChange={() => setForm("integrated")}
          />
          Fully integrated
        </label>

        <label>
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

      <fieldset>
        <legend>Transmission</legend>

        <label>
          <input
            type="radio"
            name="transmission"
            value="automatic"
            checked={transmission === "automatic"}
            onChange={() => setTransmission("automatic")}
          />
          Automatic
        </label>

        <label>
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

      <fieldset>
        <legend>Engine</legend>

        <label>
          <input
            type="radio"
            name="engine"
            value="diesel"
            checked={engine === "diesel"}
            onChange={() => setEngine("diesel")}
          />
          Diesel
        </label>

        <label>
          <input
            type="radio"
            name="engine"
            value="petrol"
            checked={engine === "petrol"}
            onChange={() => setEngine("petrol")}
          />
          Petrol
        </label>

        <label>
          <input
            type="radio"
            name="engine"
            value="hybrid"
            checked={engine === "hybrid"}
            onChange={() => setEngine("hybrid")}
          />
          Hybrid
        </label>

        <label>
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

      <button type="submit">Search</button>
    </form>
  );
};

export default CampersSidebar;
