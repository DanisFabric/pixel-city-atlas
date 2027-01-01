# Vehicles and drivable seams

For regular streets keep Studio's Fleet, Street.edge and traffic signals. For manual axial lanes use actors.vehicle(a,b,z,id,axis,reverse,braking,type). Keep IDs unique across simultaneous vehicles. Study [native detail](street-standard.png) at equal person height. A grid sedan spans about 134 logical pixels. Never stretch a raster to reach this width.

## Curves, bridges and custom lanes

New Studio projects include road-cars.js, a heading-aware pixel renderer with seven body profiles, depth, contact shadows, wheel rotation, signals and light spill. Keep a stable profile through turns. Adjust plate, taxi, paint, traffic side and vehicle mix to local evidence. For older hosts reuse the renderer's sprite(index,radians) and adapt blitting, depth and lighting to the local engine. Keep the existing model if it already meets that standard.

Inside animateCity(t,sites,actors), pass ground position and the current road tangent. The example covers one visible section of a longer lane. Continue its route offscreen or behind a real obstruction.

```js
const d = t * 36, h = Math.atan2(222,359)
const dx = Math.cos(h), dy = Math.sin(h)
actors.roadCar({id:'west-4', index:4, a:800+d*dx, b:720+d*dy,
  z:1, dx, dy, travel:d, braking:false, signal:0})
```

- Set z to pavement elevation. travel is cumulative ground distance. Keep it fixed when stopped. Use the last valid tangent at rest. Select from RoadCars.fleet by index. The first seven are SUV, electric sedan, van, hatchback, cab, sedan and MPV. Signal is −1 or +1 during a lit phase, 0 otherwise. Disable overlapping grid traffic on a custom segment.
- Interpolate arc length along rounded bends. Offset lanes along the local normal. Check wheel positions at both axles, body envelopes including overhang, clearance at the tightest bend, phase continuity and non-overlap with people. Draw connected road surfaces together before curbs and markings. Inspect the final bridge join even when path math passes.
- Compare unoccluded front and rear quarters and the narrowest angle, at native scale and on the real street. Make shape differences survive recoloring. Verify separate tires, wheel wells, windshield slope, pillars, windows, belt line, lamps and bumper. Reject floating or box-only silhouettes. Check depth behind trees, wheel rotation, braking and light direction at night.
- For custom models run `node "$SKILL/scripts/check-cars.cjs" ./city`. In Studio include a moving car or bus in checks. Track the same ID on the road for stop, travel and restart. For parked-only scenes set traffic false and inspect parked models by eye. Native projected span is approximately twice half-length × |dx−dy| plus twice half-width × |dx+dy| for a unit tangent. Near head-on the bumper can mask tire contact. Inspect the next angle too.
- Studio tests mass, depth and material separation to catch obvious placeholders. They cannot certify design, framing or local authenticity. Compare to the mature reference whenever changing the renderer.
