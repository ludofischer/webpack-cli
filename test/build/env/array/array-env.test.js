"use strict";

const path = require("node:path");

const { run } = require("../../../utils/test-utils");

const devFile = path.join(__dirname, "./dist/dev.js");
const prodFile = path.join(__dirname, "./dist/prod.js");

describe("env array", () => {
  it("is able to set two different environments for an array configuration", async () => {
    const { exitCode, stderr, stdout } = await run(__dirname);

    expect(exitCode).toBe(0);
    expect(stderr).toBeFalsy();
    expect(stdout).toBeTruthy();

    const { x } = await import("tinyexec");
    const devScript = await x("node", [devFile]);
    const prodScript = await x("node", [prodFile]);

    expect(devScript.stdout.trim()).toBe("environment is development");
    expect(prodScript.stdout.trim()).toBe("environment is production");
  });
});
