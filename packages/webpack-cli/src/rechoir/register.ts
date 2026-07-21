/* Adapted from rechoir
Copyright (c) 2014-2019, 2021 Tyler Kellen <tyler@sleekcode.net>,
Blaine Bublitz <blaine.bublitz@gmail.com>, and Eric Schoffstall <yo@contra.io> */

import { type RegisterFn } from "interpret";

export default function register(cwd: string, moduleName: string, register?: RegisterFn) {
  let result;
  try {
    const modulePath = require.resolve(moduleName, { paths: [cwd] });
    result = require(modulePath);
    if (typeof register === "function") {
      register(result);
    }
  } catch (err) {
    result = err;
  }
  return result;
}
