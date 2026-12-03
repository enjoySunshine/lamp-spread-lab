const test = require("node:test");
const assert = require("node:assert/strict");
const { standardDeviationalEllipse } = require("../index.js");
const { featureCollection, point } = require("@turf/helpers");

test("three lamps keep their places and the ring closes", () => {
  const lamps = featureCollection([
    point([0, 0], { name: "a", bright: 1 }),
    point([4, 0], { name: "b", bright: 2 }),
    point([0, 4], { name: "c", bright: 3 }),
  ]);
  const ring = standardDeviationalEllipse(lamps, { steps: 4, properties: { name: "loop" } });
  assert.equal(ring.properties.name, "loop");
  assert.equal(ring.geometry.coordinates[0].length, 5);
  assert.equal(ring.geometry.coordinates[0][0][0], ring.geometry.coordinates[0].at(-1)[0]);
  assert.equal(ring.properties.standardDeviationalEllipse.numberOfFeatures, 3);
  assert.equal(typeof ring.properties.standardDeviationalEllipse.semiMajorAxis, "number");
  assert.equal(lamps.features[0].geometry.coordinates[0], 0);
  assert.equal(lamps.features[0].properties.name, "a");
});

test("a missing weight still returns a center", () => {
  const lamps = featureCollection([
    point([0, 0]),
    point([4, 0]),
    point([0, 4]),
  ]);
  const ring = standardDeviationalEllipse(lamps, { steps: 4 });
  const center = ring.properties.standardDeviationalEllipse.meanCenterCoordinates;
  assert.equal(typeof center[0], "number");
  assert.equal(typeof center[1], "number");
  assert.equal(ring.geometry.coordinates[0].length, 5);
});
