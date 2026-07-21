/* Adapted from rechoir
Copyright (c) 2014-2019, 2021 Tyler Kellen <tyler@sleekcode.net>,
Blaine Bublitz <blaine.bublitz@gmail.com>, and Eric Schoffstall <yo@contra.io> */

import path from "node:path";

function getLongExtension(basename: string) {
  if (basename[basename.length - 1] === ".") {
    return null;
  }

  const startIndex = basename[0] === "." ? 1 : 0;

  const dotIndex = basename.indexOf(".", startIndex);
  if (dotIndex <= startIndex) {
    return null;
  }

  return basename.slice(dotIndex);
}

function getPossibleExtensions(longExtension: string) {
  const arr = [longExtension];
  const len = longExtension.length;
  let startIndex = 1;

  while (startIndex < len) {
    const dotIndex = longExtension.indexOf(".", startIndex);
    if (dotIndex < 0) {
      break;
    }
    arr.push(longExtension.slice(dotIndex));
    startIndex = dotIndex + 1;
  }

  return arr;
}

export default function extension(input: string) {
  const basename = path.basename(input);
  const longExtension = getLongExtension(basename);
  if (!longExtension) {
    return;
  }
  return getPossibleExtensions(longExtension);
}
