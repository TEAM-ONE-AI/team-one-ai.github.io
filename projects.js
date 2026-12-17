/*
 * TEAM ONE site content. This is the only file you need to edit to add a project
 * or fill in the team section. See README.md, "Add a project".
 *
 * Project fields (only title, challenge and summary are required):
 *
 *   id         Short, unique, lower-case slug. Becomes the #anchor link.
 *   hidden     true keeps the entry off the page while details are pending.
 *   challenge  Challenge label shown above the title, e.g. "Challenge 2.3".
 *   title      Project title.
 *   tagline    One-sentence question or promise, shown in italics.
 *   summary    One short paragraph: what we did and how. Plain text.
 *   result     The one key result: { value: "1.000", text: "what the number means" }.
 *   note       Optional status line, e.g. "Code link to follow."
 *   figure     { src, alt, caption, width, height }. Put the image in assets/figures/.
 *              width/height are the image's pixel size (they prevent layout shift).
 *   poster     Optional still image shown in the video player before it plays.
 *   links      Any of: code, report, video, demo. Leave a link out until it is confirmed.
 *              video can be a YouTube/Vimeo link or a direct .mp4/.webm file;
 *              the player loads only when someone presses play.
 *
 * Copy this template to add a project:
 *
 * {
 *   id: "my-project",
 *   hidden: false,
 *   challenge: "Challenge X.Y",
 *   title: "My project",
 *   tagline: "The question we answered, in one sentence.",
 *   summary: "What we built and how, in two to four sentences.",
 *   result: { value: "0.95", text: "what the number measures and against what" },
 *   figure: {
 *     src: "assets/figures/my-project.png",
 *     alt: "Describe what the figure shows for screen-reader users.",
 *     caption: "Tell the reader what to look at.",
 *     width: 1600, height: 900
 *   },
 *   links: {
 *     code: "https://github.com/TEAM-ONE-AI/my-project",
 *     report: "https://github.com/TEAM-ONE-AI/my-project/blob/main/report.pdf",
 *     video: "https://www.youtube.com/watch?v=...",
 *     demo: "https://..."
 *   }
 * },
 */

window.PROJECTS = [
  {
    id: "cascade-hunters",
    challenge: "Challenge 2.3",
    title: "Cascade Hunters",
    tagline: "Teaching AI to read magic-angle graphene.",
    summary:
      "Scanning tunnelling microscopy (STM) maps of magic-angle twisted bilayer graphene encode the twist angle, the dielectric screening and the lattice corrugation. We recover all three by fitting the challenge's own simulator, including its instrument distortions, to each map and ranking the 86 simulated parameter sets by likelihood. On real STM data the same blind fits reproduce one published twist angle and miss another by 0.05°, and the residuals show less spectral weight at zero bias than the theory predicts.",
    result: {
      value: "1.000",
      text: "challenge score on the 60 held-out development maps (60 of 60 exact), against 0.833 for the official baseline",
    },
    figure: {
      src: "assets/figures/cascade-hunters-fig1.png",
      alt: "Four panels. A bar chart of challenge scores: baseline 0.833, feature model 0.983, inverse solver 1.000. Then a measured cascade map, our forward-model fit that looks almost identical, and the residual between them.",
      caption:
        "Report FIG. 1. (a) Challenge score on 60 held-out development maps (solid) and 240 independent synthetic maps (light). (b) A hard development map, (c) the best-fitting forward model and (d) their difference, which follows the peaks like the simulator's signal-scaled noise.",
      width: 1848,
      height: 498,
    },
    links: {
      code: "https://github.com/TEAM-ONE-AI/mic3-cascade-hunters",
      report: "https://github.com/TEAM-ONE-AI/mic3-cascade-hunters/blob/main/docs/Cascade_Hunters_Report.pdf",
    },
  },

  {
    id: "short-pulse-hot-film",
    challenge: "Challenge 2.9 · Waviks",
    title: "Short Pulse, Hot Film",
    tagline: "How does pulse width change laser heating in a TEM?",
    summary:
      "In situ transmission electron microscopy (TEM) studies crystallise amorphous tungsten selenide films with 10 ms laser pulses. We ask whether a 300 µs pulse at the same 9.2 mW still heats the film enough to be worth testing. A nonlinear radial heat model of the film and its silicon nitride support, calibrated on published continuous-wave electron energy-loss (EELS) temperatures, compares both pulse widths on 80 shared parameter draws. We propose a four-arm experiment to test the prediction.",
    result: {
      value: "74%",
      text: "of the 10 ms temperature rise kept by a 300 µs pulse on MoSe₂, ending 64 K cooler at the hole centre in all 80 draws. These are model predictions: no pulsed temperature measurement exists for this setup.",
    },
    figure: {
      src: "assets/figures/short-pulse-hot-film-fig1b.png",
      alt: "Model prediction of hole-centre temperature against time on a log axis at 9.2 mW. The MoSe2 300 microsecond curve stops at about 462 K while still rising; the MoSe2 10 millisecond curve reaches about 533 K; graphene at 10 milliseconds reaches about 408 K.",
      caption:
        "Report FIG. 1b, model prediction. Hole-centre temperature at 9.2 mW; dots mark pulse ends. The 300 µs curve stops while still rising.",
      width: 633,
      height: 568,
    },
    links: {
      code: "https://github.com/TEAM-ONE-AI/mic3-waviks-2.9",
      report: "https://github.com/TEAM-ONE-AI/mic3-waviks-2.9/blob/main/docs/Waviks_Laser_Heating_Report.pdf",
    },
  },

  {
    id: "physaudit",
    challenge: "Challenge 4 · TEM-view",
    title: "PhysAudit",
    tagline: "Can an AI scientist tell when its microscope is wrong?",
    summary:
      "TEM-view is a browser-based digital twin of a transmission electron microscope. Autonomous AI scientists (Claude Sonnet 5.5, Opus 5.5 and Fable 5.2) audit it as a black box. Each hypothesis cites literature retrieved live, is locked before measurement and is re-run by an independent reviewer. Only accepted findings unlock the simulator source for a repair step, where each patch must pass the full regression suite.",
    result: {
      value: "11",
      text: "distinct peer-reviewed simulator bugs found by the final agent harness, up from 2 with the first. All 11 promoted patches pass 107 of 107 regression controls.",
    },
    figure: {
      src: "assets/figures/physaudit-si-002.png",
      alt: "Log-scale chart of the silicon 002 to 111 intensity ratio at 20, 50 and 100 nm thickness. TEM-view as shipped sits near 0.0002 to 0.0005. With our patch it rises to 0.21, 2.3 and 4.3, close to the abTEM reference values 0.23, 8.7 and 5.8.",
      caption:
        "Finding 07: silicon along [110] at 200 kV. TEM-view leaves out double diffraction, so the 002 spot comes out more than a thousand times weaker than in a multislice reference. Our patch brings it to within the factor-of-ten acceptance band. Values from the finding's report.",
      width: 1520,
      height: 940,
    },
    links: {
      code: "https://github.com/TEAM-ONE-AI/mic3-temview-audit",
      report: "https://github.com/TEAM-ONE-AI/mic3-temview-audit/blob/main/PROJECT_SUMMARY.pdf",
    },
  },

  {
    id: "scope",
    challenge: "Challenge 3.12",
    title: "SCOPE",
    tagline: "One agent for three microscope control programs, from pixels alone.",
    summary:
      "SCOPE operates simulated control software for two transmission electron microscopes and a scanning electron microscope on randomised layouts. It sees only screenshots and acts only through the mouse and keyboard, with no access to page internals or instrument APIs. A YOLOv11 detector with a text recogniser, trained on separate practice layouts, parses the controls. The agent then works through the challenge tasks, from finding a particle to focusing and saving a micrograph with the required metadata.",
    result: {
      value: "0.948",
      text: "official Level 2 score on unused layouts (seed 2027; target 0.80). Level 1 reached 0.805 on seed 2028 (target 0.90). Latest runs as of 17 December 2026, on different development revisions.",
    },
    note: "Work in progress. Code, report and demo links to follow.",
    links: {},
  },

  {
    id: "inverse-lithography",
    challenge: "Challenge 3.21 · TwinLitho",
    title: "Inverse Lithography",
    tagline: "Planning electron-beam doses that print the intended shape.",
    summary:
      "TwinLitho simulates electron-beam lithography: the beam blurs a planned dose map and the resist develops wherever the exposure crosses a threshold. We plan the dose with a class-balanced loss that rewards each pixel for landing on the correct side of that threshold, optimised through the simulator with no training data. A tool-using LLM can also steer the planner through virtual trials; our recorded session is published as a replay, checked against fresh simulations.",
    result: {
      value: "0.999",
      text: "mean IoU on 12 held-out layouts and 1.000 on 8 unseen bowties, against 0.320 and 0.795 for the best supplied baseline. Under the challenge's process shift it falls to 0.181.",
    },
    figure: {
      src: "assets/figures/inverse-lithography-bowtie.png",
      alt: "Four square maps of a bowtie pattern: the target, our planned dose concentrated at edges and corners, the developed pattern matching the target, and an almost empty error map with a single excess pixel.",
      caption:
        "TwinLitho v2.0 bowtie, seed 2026: target, planned dose, developed pattern and error (developed minus target). Planned and delivered IoU 99.89%; the one coral pixel is excess.",
      width: 1376,
      height: 366,
    },
    note: "Code and report links to follow.",
    links: {},
  },
];

/*
 * Team section. Leave a list empty to hide it.
 *   members: { name: "...", role: "optional", url: "optional profile link" }
 *   social:  { label: "Bluesky", url: "https://..." }  Add only links the team has approved.
 */
window.TEAM = {
  members: [],
  social: [],
};
