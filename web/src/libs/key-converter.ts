import { convertHangulToQwerty } from "es-hangul";

export function convertToKey(value: string) {
  const qwertyValue = convertHangulToQwerty(value);
  const lowerCaseValue = convertUpperToLowerCase(qwertyValue);
  const hyphenatedValue = convertSpaceToHyphen(lowerCaseValue);
  return removeDisallowedCharacters(hyphenatedValue);
}

function convertUpperToLowerCase(value: string) {
  return value.toLowerCase();
}

function convertSpaceToHyphen(value: string) {
  return value.replace(/\s/g, "-");
}

function removeDisallowedCharacters(value: string) {
  return value.replace(/[^a-z0-9-]/g, "");
}
