"use strict";
/* Adapted from rechoir
Copyright (c) 2014-2019, 2021 Tyler Kellen <tyler@sleekcode.net>,
Blaine Bublitz <blaine.bublitz@gmail.com>, and Eric Schoffstall <yo@contra.io> */

const extension = require("../../../packages/webpack-cli/lib/rechoir/extension").default;

describe("Take out possible extensions from a file path", () => {
  it('should return an extension: ".js" from "app.js"', (done) => {
    expect(extension("app.js")).toEqual([".js"]);
    expect(extension("a/b/c/app.js")).toEqual([".js"]);
    done();
  });

  it('should return extensions: ".babel.js" and ".js" from "app.babel.js"', (done) => {
    expect(extension("app.babel.js")).toEqual([".babel.js", ".js"]);
    expect(extension("a/b/c/app.babel.js")).toEqual([".babel.js", ".js"]);
    done();
  });

  it('should return extensions: ".aaa.bbb.ccc", ".aaa.bbb" and ".ccc" from "app.aaa.bbb.ccc"', (done) => {
    expect(extension("app.aaa.bbb.ccc")).toEqual([".aaa.bbb.ccc", ".bbb.ccc", ".ccc"]);
    expect(extension("a/b/c/app.aaa.bbb.ccc")).toEqual([".aaa.bbb.ccc", ".bbb.ccc", ".ccc"]);
    done();
  });

  it('should return an extension: ".j" from "app.j"', (done) => {
    expect(extension("app.j")).toEqual([".j"]);
    expect(extension("a/b/c/app.j")).toEqual([".j"]);
    done();
  });

  it('should return extensions: ".b.j" and ".j" from "app.b.j"', (done) => {
    expect(extension("app.b.j")).toEqual([".b.j", ".j"]);
    expect(extension("a/b/c/app.b.j")).toEqual([".b.j", ".j"]);
    done();
  });

  it('should return extensions: ".a.b.c", ".a.b" and ".c" from "app.a.b.c"', (done) => {
    expect(extension("app.a.b.c")).toEqual([".a.b.c", ".b.c", ".c"]);
    expect(extension("a/b/c/app.a.b.c")).toEqual([".a.b.c", ".b.c", ".c"]);
    done();
  });

  it('should return undefined from "."', (done) => {
    expect(extension(".")).toBeUndefined();
    expect(extension("a/b/c/.")).toBeUndefined();
    done();
  });

  it('should return undefined from ".."', (done) => {
    expect(extension("..")).toBeUndefined();
    expect(extension("a/b/c/..")).toBeUndefined();
    done();
  });

  it('should return undefined from "..."', (done) => {
    expect(extension("...")).toBeUndefined();
    expect(extension("a/b/c/...")).toBeUndefined();
    done();
  });

  it('should return undefined from "a."', (done) => {
    expect(extension("a.")).toBeUndefined();
    expect(extension("a/b/c/a.")).toBeUndefined();
    done();
  });

  it('should return undefined from "app."', (done) => {
    expect(extension("app.")).toBeUndefined();
    expect(extension("a/b/c/app.")).toBeUndefined();
    done();
  });

  it('should return undefined from "a.b.c."', (done) => {
    expect(extension("a.b.c.")).toBeUndefined();
    expect(extension("a/b/c/a.b.c.")).toBeUndefined();
    done();
  });

  it('should return undefined from ".a"', (done) => {
    expect(extension(".a")).toBeUndefined();
    expect(extension("a/b/c/.a")).toBeUndefined();
    done();
  });

  it('should return undefined from ".app"', (done) => {
    expect(extension(".app")).toBeUndefined();
    expect(extension("a/b/c/.app")).toBeUndefined();
    done();
  });

  it('should return undefined from ".a."', (done) => {
    expect(extension(".a.")).toBeUndefined();
    expect(extension("a/b/c/.a.")).toBeUndefined();
    done();
  });

  it('should return undefined from ".app."', (done) => {
    expect(extension(".app.")).toBeUndefined();
    expect(extension("a/b/c/.app.")).toBeUndefined();
    done();
  });

  it('should return undefined from ".a.b.c."', (done) => {
    expect(extension(".a.b.c.")).toBeUndefined();
    expect(extension("a/b/c/.a.b.c.")).toBeUndefined();
    done();
  });

  it('should return ".b.c" and ".c" from ".a.b.c"', (done) => {
    expect(extension(".a.b.c")).toEqual([".b.c", ".c"]);
    expect(extension("a/b/c/.a.b.c")).toEqual([".b.c", ".c"]);
    done();
  });

  it('should return ".bb.cc" and ".cc" from ".aa.bb.cc"', (done) => {
    expect(extension(".aa.bb.cc")).toEqual([".bb.cc", ".cc"]);
    expect(extension("a/b/c/.aa.bb.cc")).toEqual([".bb.cc", ".cc"]);
    done();
  });

  it('should return "..b" and ".b" from ".a..b"', (done) => {
    expect(extension(".a..b")).toEqual(["..b", ".b"]);
    expect(extension("a/b/c/.a..b")).toEqual(["..b", ".b"]);
    done();
  });
});
