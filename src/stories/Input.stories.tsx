import type { Meta, StoryFn } from "@storybook/react-vite";
import { useState } from "react";
import { Input } from "../components/Input/Input";

export default {
  title: "Input/SmartInput",
  component: oninput,
} as Meta<typeof oninput>;

const Template: StoryFn<typeof oninput> = (args) => {
  const [value, setValue] = useState("");
  return (
    <Input {...args} value={value} onChange={(e) => setValue(e.target.value)} />
  );
};

export const Text = Template.bind({});
Text.args = {
  type: "text",
  placeholder: "Text input",
  clearable: false,
};

export const TextClearable = Template.bind({});
TextClearable.args = {
  type: "text",
  placeholder: "Clearable input",
  clearable: true,
};

export const Password = Template.bind({});
Password.args = {
  type: "password",
  placeholder: "Password input",
  clearable: false,
};

export const PasswordClearable = Template.bind({});
PasswordClearable.args = {
  type: "password",
  placeholder: "Password clearable",
  clearable: true,
};

export const Number = Template.bind({});
Number.args = {
  type: "number",
  placeholder: "Number input",
  clearable: false,
};

export const NumberClearable = Template.bind({});
NumberClearable.args = {
  type: "number",
  placeholder: "Number clearable",
  clearable: true,
};
