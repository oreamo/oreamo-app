const JAMO_KEYS = (
  "r R rt s sw sg e E f fr fa fq ft fx fv fg a q Q qt t T d w W c z x v g " +
  "k o i O j p u P h hk ho hl y n nj np nl b m ml l"
).split(" ");
const INITIAL_KEYS = "r R s e E f a q Q t T d w W c z x v g".split(" ");
const MEDIAL_KEYS = JAMO_KEYS.slice(30);
const FINAL_KEYS = [
  "",
  ..."r R rt s sw sg e f fr fa fq ft fx fv fg a q qt t T d w c z x v g".split(
    " ",
  ),
];

const FIRST_JAMO_CODE = "ㄱ".charCodeAt(0);
const FIRST_SYLLABLE_CODE = "가".charCodeAt(0);

export function convertToKey(value: string) {
  const qwertyValue = convertHangulToQwerty(value);
  const lowerCaseValue = convertUpperToLowerCase(qwertyValue);
  const hyphenatedValue = convertSpaceToHyphen(lowerCaseValue);
  return removeDisallowedCharacters(hyphenatedValue);
}

function convertHangulToQwerty(value: string) {
  return value
    .replace(/[ㄱ-ㅣ]/g, (jamo) => {
      return JAMO_KEYS[jamo.charCodeAt(0) - FIRST_JAMO_CODE];
    })
    .replace(/[가-힣]/g, (syllable) => {
      const index = syllable.charCodeAt(0) - FIRST_SYLLABLE_CODE;
      const initialKey = INITIAL_KEYS[Math.floor(index / 588)];
      const medialKey = MEDIAL_KEYS[Math.floor((index % 588) / 28)];
      const finalKey = FINAL_KEYS[index % 28];
      return `${initialKey}${medialKey}${finalKey}`;
    });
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
