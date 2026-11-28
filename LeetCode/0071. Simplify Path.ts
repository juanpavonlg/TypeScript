function simplifyPath(path: string): string {
  path += "/";
  path = path.replace(/\/+/g, "/");
  path = path.replace(/^\/(\.(?![^/])\/)+/g, "/");
  path = path.replace(/(\/[^/]+)(\/\.(?![^/]))+/g, "$1");
  let len = 0;
  while (len !== path.length) {
    len = path.length;
    path = path.replace(/(^\/|\/[^/]+\/)\.\.(?![^/])/, "");
  }
  return path.length > 1 ? path.replace(/\/$/, "") : path;
} // simplifyPath()

console.log(simplifyPath("/home/"));
console.log(simplifyPath("/home//foo/"));
console.log(simplifyPath("/home/user/Documents/../Pictures"));
console.log(simplifyPath("/../"));
console.log(simplifyPath("/.../a/../b/c/../d/./"));
console.log(simplifyPath("/././//o/TBKI/Bggy/rVD/.//"));
console.log(simplifyPath("/a/./b/../../c/"));
console.log(simplifyPath("/."));
console.log(simplifyPath("/.././em/jl///../.././../E/"));
