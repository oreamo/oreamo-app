import { convertHangulToQwerty } from "es-hangul";

export function useKeyConverter() {
  const convertInputToKey = (value: string) => {
    return convertHangulToQwerty(value)
      .toLowerCase()
      .replace(/\s/g, "-")
      .replace(/[^a-z0-9-]/g, "");
  };

  return {
    convertInputToKey,
  };
}
