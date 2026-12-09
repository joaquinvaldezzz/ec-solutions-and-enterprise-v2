"use client";

import { Form as AriaForm } from "react-aria-components";

import type { ComponentPropsWithRef } from "react";

export const Form = (props: ComponentPropsWithRef<typeof AriaForm>) => {
  return <AriaForm {...props} />;
};

Form.displayName = "Form";
