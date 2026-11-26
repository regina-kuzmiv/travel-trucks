"use client";

import * as yup from "yup";
import { useId, useState, useRef } from "react";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { bookCamper } from "@/lib/api/clientApi";
import toast, { Toaster } from "react-hot-toast";
import css from "./NoteForm.module.css";

const BookingFormSchema = yup.object().shape({
  name: yup
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(15, "Name is too long")
    .required("Name is required"),
  email: yup
    .string()
    .email("Invalid email address")
    .max(50, "Email is too long")
    .required("Email is required"),
});

export default function BookingForm() {
  const [error, setError] = useState("");

  const handleSuccess = () => toast.success("Successfully toasted!");

  const formRef = useRef<HTMLFormElement>(null);

  const fieldId = useId();
  const queryClient = useQueryClient();
  const createMutation = useMutation({
    mutationFn: bookCamper,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["booking"] });
      handleSuccess();

      formRef.current?.reset();
    },
  });

  const formAction = async (formData: FormData) => {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    try {
      await BookingFormSchema.validate({
        name,
        email,
      });

      setError("");
      createMutation.mutate({ name, email });
    } catch {
      setError("Please check the form fields");
    }
  };
  return (
    <form ref={formRef} action={formAction} className={css.form}>
      <div className={css.formGroup}>
        <label htmlFor={`${fieldId}-name`}>Name</label>
        <input
          id={`${fieldId}-name`}
          type="text"
          name="name"
          className={css.input}
          required
        />

        <label htmlFor={`${fieldId}-email`}>Email</label>
        <input
          id={`${fieldId}-email`}
          type="email"
          name="email"
          className={css.input}
          required
        />
      </div>

      <div className={css.actions}>
        <button type="submit" className={css.submitButton}>
          Send
        </button>
      </div>
      {error && <p>{error}</p>}
      <Toaster />
    </form>
  );
}
