/* Holiday Challenge robot engine. Pure logic, shared by the page and the tests. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.HCEngine = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];

  /* A program is a list. Each item is "F", "L", "R" or {rep: n, body: [...]}. */
  function flatten(program, out) {
    out = out || [];
    for (var i = 0; i < program.length; i++) {
      var it = program[i];
      if (typeof it === "string") out.push(it);
      else if (it && it.rep > 0) for (var k = 0; k < it.rep; k++) flatten(it.body || [], out);
    }
    return out;
  }
  function count(program) {
    var n = 0;
    for (var i = 0; i < program.length; i++) {
      var it = program[i];
      n += typeof it === "string" ? 1 : 1 + count(it.body || []);
    }
    return n;
  }
  function isWall(level, x, y) {
    for (var i = 0; i < level.walls.length; i++) if (level.walls[i][0] === x && level.walls[i][1] === y) return true;
    return false;
  }
  /* Returns {trace, ok, onFlag, gems, allGems, bumped}. trace[0] is the start state. */
  function simulate(level, program) {
    var cmds = flatten(program);
    if (cmds.length > 500) cmds = cmds.slice(0, 500);
    var x = level.start[0], y = level.start[1], d = level.start[2];
    var got = {}, gems = 0;
    var trace = [{ x: x, y: y, d: d, cmd: null, gem: false, bump: false }];
    var bumped = false;
    for (var i = 0; i < cmds.length; i++) {
      var c = cmds[i], gem = false, bump = false;
      if (c === "L") d = (d + 3) % 4;
      else if (c === "R") d = (d + 1) % 4;
      else if (c === "F") {
        var nx = x + DX[d], ny = y + DY[d];
        if (nx < 0 || ny < 0 || nx >= level.w || ny >= level.h || isWall(level, nx, ny)) bump = true;
        else {
          x = nx; y = ny;
          for (var s = 0; s < level.stars.length; s++) {
            if (level.stars[s][0] === x && level.stars[s][1] === y && !got[s]) { got[s] = true; gems++; gem = true; }
          }
        }
      }
      trace.push({ x: x, y: y, d: d, cmd: c, gem: gem, bump: bump });
      if (bump) { bumped = true; break; }
    }
    var onFlag = x === level.flag[0] && y === level.flag[1];
    return { trace: trace, ok: onFlag && !bumped, onFlag: onFlag, bumped: bumped, gems: gems, allGems: gems === level.stars.length };
  }
  /* 1 star for finishing, 1 for every gem collected, 1 for using no more blocks than the model answer. */
  function rate(level, program) {
    var r = simulate(level, program);
    if (!r.ok) return { result: r, stars: 0 };
    var stars = 1 + (r.allGems ? 1 : 0) + (count(program) <= count(level.solution) ? 1 : 0);
    return { result: r, stars: stars };
  }
  return { simulate: simulate, count: count, flatten: flatten, rate: rate };
});
