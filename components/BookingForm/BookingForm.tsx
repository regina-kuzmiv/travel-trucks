"use client";

import * as yup from "yup";
import { useId, useState, useRef } from "react";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { bookingRequests, BookingRequestsProps } from "@/lib/api/clientApi";
import toast, { Toaster } from "react-hot-toast";
import { useParams } from "next/navigation";
import css from "./BookingForm.module.css";
import { IoAlertCircleOutline } from "react-icons/io5";

const BookingFormSchema = yup.object().shape({
  name: yup
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(15, "Name is too long")
    .matches(/^[a-zA-Zа-яА-ЯіІїЇєЄ\s'-]+$/, "Please enter your name.")
    .required("Name is required"),
  email: yup
    .string()
    .email("Please enter your email.")
    .max(50, "Email is too long")
    .required("Email is required"),
});

type BookingMutationProps = {
  camperId: string;
  newBooking: BookingRequestsProps;
};

export default function BookingForm() {
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
  }>({});

  const { camperId } = useParams<{ camperId: string }>();

  const handleSuccess = () =>
    toast.success("Your booking request has been sent successfully!");

  const formRef = useRef<HTMLFormElement>(null);

  const fieldId = useId();
  const queryClient = useQueryClient();
  const createMutation = useMutation({
    mutationFn: ({ camperId, newBooking }: BookingMutationProps) =>
      bookingRequests(camperId, newBooking),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["booking"] });
      handleSuccess();

      formRef.current?.reset();
    },
    onError: () => {
      toast.error("Something went wrong. Please try again.");
    },
  });

  const formAction = async (formData: FormData) => {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;

    try {
      await BookingFormSchema.validate({ name, email }, { abortEarly: false });

      setErrors({});

      createMutation.mutate({
        camperId,
        newBooking: { name, email },
      });
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const fieldErrors: { name?: string; email?: string } = {};

        error.inner.forEach((validationError) => {
          if (validationError.path) {
            fieldErrors[validationError.path as "name" | "email"] =
              validationError.message;
          }
        });

        setErrors(fieldErrors);
      }
    }
  };

  return (
    <div className={css.container}>
      <div className={css.bookingHeader}>
        <h3>Book your campervan now</h3>
        <p>Stay connected! We are always ready to help you.</p>
      </div>

      <form ref={formRef} action={formAction} className={css.form} noValidate>
        <div className={css.formGroup}>
          <div className={css.inputWrapper}>
            <label
              htmlFor={`${fieldId}-name`}
              className={`${css.label} ${errors.name ? css.errorLabel : ""}`}
            >
              Name*
            </label>

            <input
              id={`${fieldId}-name`}
              type="text"
              name="name"
              className={`${css.input} ${errors.name ? css.inputError : ""}`}
              placeholder="Name*"
              aria-invalid={Boolean(errors.name)}
            />

            {errors.name && <IoAlertCircleOutline className={css.errorIcon} />}
          </div>

          <div className={css.inputWrapper}>
            <label
              htmlFor={`${fieldId}-email`}
              className={`${css.label} ${errors.email ? css.errorLabel : ""}`}
            >
              Email*
            </label>

            <input
              id={`${fieldId}-email`}
              type="email"
              name="email"
              className={`${css.input} ${errors.email ? css.inputError : ""}`}
              placeholder="Email*"
              aria-invalid={Boolean(errors.email)}
            />

            {errors.email && <IoAlertCircleOutline className={css.errorIcon} />}
          </div>
        </div>

        <div className={css.actions}>
          <button
            type="submit"
            className={css.submitBtn}
            disabled={createMutation.isPending}
          >
            {createMutation.isPending ? "Sending..." : "Send"}
          </button>
        </div>

        <Toaster />
      </form>
    </div>
  );
}
