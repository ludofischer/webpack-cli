/* Adapted from rechoir
Copyright (c) 2014-2019, 2021 Tyler Kellen <tyler@sleekcode.net>,
Blaine Bublitz <blaine.bublitz@gmail.com>, and Eric Schoffstall <yo@contra.io> */

import { type Extension } from "interpret";

function normalizer(config: Extension | null): Extension {
  if (typeof config === "string") {
    return { module: config } as Extension;
  }
  return config as Extension;
}

export default function normalize(config: Extension | Extension[] | null) {
  if (Array.isArray(config)) {
    return config.map(normalizer);
  }
  return normalizer(config);
}
