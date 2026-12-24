# Reach: robotics template

A product site for a robot, a machine or any industrial hardware sold to operations people. The page reads like
the machine's own console: hairline panels, corner brackets, extended capitals, mono readouts and one signal lime.
Sample brand: Corvid Robotics and its picking cell Reach 7, an arm that picks orders overnight in small warehouses
(invented; every figure, price and date is sample content).

Style: Futuristic (family: Tech and future). Light and dark themes: the night warehouse (graphite) and the clean
room (chalk white). The camera panels stay dark in both, like monitors on a console. Glow is used sparingly: the
live dots, the target lock and the peak bar of the night chart.

## Pages

- `index.html`: hero with the wrist-camera video and its heads-up display, readout strip; 01 Perception (live point
  cloud, shelf or top view, pick next); 02 The cell (photo with four numbered callouts linked to a list);
  03 One night (picks per hour, 22:00 to 06:00, lettered notes); 04 Install (a ten-day track with five stops);
  05 Lease or buy; 06 Questions; 07 Site visit form with an address card; footer.
- `specs.html`: the spec sheet in four tables, the two cell options, and a site checklist that says when you are
  ready for a survey.
- `404.html`: "Nothing on this shelf", on a camera panel.

## Edit the content

- `js/content.js` is the one file for the product's details: hero readouts, joint angles, callouts (with their
  positions on the photo), the night chart, install steps, plans, questions, the spec sheet and options.
  `js/render.js` builds the lists from it.
- Section copy (headlines and paragraphs) lives in the HTML, one commented block per section.
- Colours and fonts: `css/theme.css` (dark first, light below). Layout and components: `css/robotics.css`.
- The point cloud: `js/cloud.js`. `W`, `D` and `levels` set the bay; the seed keeps it the same on every visit.
  Re-capture `assets/img/cloud-fallback.webp` if you change it.
- The forms are samples: they check the fields, show a confirmation and send nothing.

## Motion

- Signature, the calibration lock (anime.js 4.5.0 timeline, on load): the camera frame draws its four corners, a lime
  scan line sweeps the picture, the target brackets fly in from wide and lock onto the gripper, the six joint
  readouts count up to their angles and the status flips from Calibrating to Locked. Afterwards the readouts drift a
  few tenths of a degree and the pick counter ticks, on the wall clock, only while the panel is on screen.
- What it sees (three.js 0.186.1): a point cloud of one shelf bay with a scan line that sweeps across it. Shelf view
  and top view move the camera, Pick next lights another box, dragging turns the bay a little. Lazy loaded, pixel
  ratio capped at 2, paused off screen and in hidden tabs, one still frame under reduced motion, a still image where
  WebGL is missing.
- One night and Install (Motion 14.6.0): the bars rise in order; the lime track runs from day 1 to day 9 and each
  stop lands as the line reaches it.
- Parts, steps, plans and questions arrive once (engine `reveal.js`). Buttons press to 0.97.
- `prefers-reduced-motion: reduce`: the video does not play (poster shown), the display is shown locked, the chart and
  track are shown finished and the point cloud is a single still frame.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`): ES modules and WebGL need it. Opened from disk,
everything reads in full; the video waits and the point cloud shows its still image. Deploy the folder to any static
host.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`, `engine/motion/`), three.js 0.186.1, Motion
14.6.0 and anime.js 4.5.0 (vendored, MIT), Saira and IBM Plex Mono (OFL, self-hosted). Video and photos from
Pixabay, demo content (see `IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.
