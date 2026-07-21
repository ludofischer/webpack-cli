/* Adapted from rechoir
Copyright (c) 2014-2019, 2021 Tyler Kellen <tyler@sleekcode.net>,
Blaine Bublitz <blaine.bublitz@gmail.com>, and Eric Schoffstall <yo@contra.io> */

import path from "node:path";
import extension from "./extension.js";
import normalize from "./normalize.js";
import register from "./register.js";

import type { ExtensionDescriptor, Extensions } from "interpret";

export function prepare(extensions: Extensions, filepath: string, cwd?: string, noThrow?: boolean) {
  let config;
  let usedExtension;
  let err: RechoirError;
  let option;
  let attempt;
  let error;
  const attempts = [];
  let onlyErrors = true;
  const exts = extension(filepath);

  if (exts) {
    exts.some((ext) => {
      usedExtension = ext;
      config = normalize(extensions[ext]);
      return Boolean(config);
    });
  }

  // eslint-disable-next-line n/no-deprecated-api
  if (Object.keys(require.extensions).includes(usedExtension as unknown as string)) {
    return true;
  }

  if (!config) {
    if (noThrow) {
      return;
    }

    throw new Error(`No module loader found for "${usedExtension}".`);
  }

  if (!cwd) {
    cwd = path.dirname(path.resolve(filepath));
  }
  if (!Array.isArray(config)) {
    config = [config];
  }

  for (const i in config) {
    option = config[i] as ExtensionDescriptor;
    attempt = register(cwd, option.module, option.register);
    error = attempt instanceof Error ? attempt : null;
    if (error) {
      attempt = null;
    }
    attempts.push({
      moduleName: option.module,
      module: attempt,
      error,
    });
    if (!error) {
      onlyErrors = false;
      break;
    }
  }
  if (onlyErrors) {
    err = new Error(`Unable to use specified module loaders for "${usedExtension}".`) as RechoirError;
    err.failures = attempts;
    if (noThrow) {
      return err;
    }

    throw err;
  }
  return attempts;
}
export interface RechoirError extends Error {
  failures: { moduleName: string; module: any; error: Error | null }[];
}
