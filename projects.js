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
 *              Use figures: [ ... ] instead to show several, one below the other.
 *   uses       Optional list of { title, text }, shown as columns across the page (stacked on phones).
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
      video: "https://www.youtube.com/watch?v=wHsFS4HEQmU",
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
      video: "https://www.youtube.com/watch?v=oVc4079w_z0",
    },
  },

  {
    id: "physaudit",
    challenge: "Challenge 3.9 · TEM-view",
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
        "Finding 07: silicon along [110] at 200 kV. TEM-view leaves out double diffraction, so the 002 spot comes out hundreds to thousands of times weaker than in a multislice reference. Our patch brings it to within the factor-of-ten acceptance band. Values from the finding's report.",
      width: 1520,
      height: 940,
    },
    links: {
      code: "https://github.com/TEAM-ONE-AI/mic3-temview-audit",
      report: "https://github.com/TEAM-ONE-AI/mic3-temview-audit/blob/main/docs/PhysAudit_Report.pdf",
      video: "https://www.youtube.com/watch?v=IVfRqld1S0k",
    },
  },

  {
    id: "scope",
    challenge: "Challenge 3.12",
    title: "SCOPE",
    tagline: "One screenshot-driven agent for three electron-microscope interfaces.",
    summary:
      "Vendor software places the same microscope controls in different places. SCOPE operates digital twins of a 300 kV and a 200 kV transmission electron microscope (TEM) and a scanning electron microscope (SEM) through their graphical interfaces, using only screenshots, mouse and keyboard. A trained widget detector with text recognition reads the controls, and a vision-language model steps in only when text matching fails. Magnification, stage and focus changes run as closed loops checked against the instrument's readouts or image physics: sharpness peaks at focus in the SEM, while TEM phase contrast is lowest there.",
    result: {
      value: "0.947",
      text: "official score with floating panels (Level 2, target 0.80) and 0.818 with docked panels (Level 1, target 0.90), means over six randomised runs. These seeds were also used during development, so they are not blind scores.",
    },
    figure: {
      src: "assets/figures/scope-fig1.png",
      alt: "Five panels from one recorded SEM run. The first screenshot with the 17 controls SCOPE found; a particle circled after the stage search; relative sharpness over 13 focus probes, dipping and recovering; and the same screen region before focusing, with absolute defocus 39.97 micrometres, and after, with 0.158 micrometres.",
      caption:
        "Report FIG. 1. One recorded Level 2 SEM run. (a) First screenshot with the 17 controls SCOPE returned (parse score 0.94). (b) The particle found after 102 s of stage search. (c) Sharpness of the 13 focus probes, in order. (d, e) The same screen region before and after focusing; defocus values come from the official checker. Marks were drawn after the run.",
      width: 1709,
      height: 475,
    },
    links: {
      code: "https://github.com/TEAM-ONE-AI/mic3-gui-agent",
      report: "https://github.com/TEAM-ONE-AI/mic3-gui-agent/blob/main/docs/SCOPE_Report.pdf",
      video: "https://www.youtube.com/watch?v=FCll3ssrsWw",
    },
  },

  {
    id: "inverse-lithography",
    challenge: "Challenge 3.21",
    title: "TwinLitho",
    tagline: "Planning electron-beam doses that survive the instrument.",
    summary:
      "In electron-beam lithography a focused beam writes a dose map, scattering blurs it, and the resist develops wherever the summed exposure crosses a threshold. We plan the dose through the TwinLitho simulator with a class-balanced loss on that threshold and exact gradients, with no training data. Planning on the virtual instrument's dwell-time grid makes the delivered dose equal the planned dose on the four official v2.0 layouts. Fixed plans fail under a process shift, so we fit drift, gain and blur from one noisy virtual measurement and replan, which raises IoU from 43.6% to 99.95% on 8 fresh cases. All results are simulated.",
    result: {
      value: "99.9%",
      text: "mean IoU on 12 held-out layouts and 100% on 8 unseen bowties, against 32.0% and 79.5% for the official baseline. Under the public process shift the same plans fall to 18.1%.",
    },
    figure: {
      src: "assets/figures/twinlitho-fig1.png",
      alt: "Five panels. A bar chart of mean IoU on held-out layouts, bowties and the shift split: ours reaches 99.9 and 100.0 percent, well above uniform, official ML and official physics baselines, and 18.1 percent under the shift where all methods collapse. Then our planned dose for a grid of rings, its developed pattern at 99.3 percent IoU, and the official v2.0 ring after dwell-time rounding: 86.4 percent for the hinge plan and 100.0 percent for our grid-aware plan.",
      caption:
        "Report FIG. 1. (a) Mean IoU on the three original splits: ours (green) against the official baselines; every method collapses under the shift. (b) Our planned dose for held-out layout rings-100 and (c) its developed pattern. (d, e) The official v2.0 ring after the virtual instrument rounds dwell times: the hinge plan loses pixels, the grid-aware plan is exact.",
      width: 1810,
      height: 523,
    },
    links: {
      code: "https://github.com/TEAM-ONE-AI/mic3-twinlitho",
      report: "https://github.com/TEAM-ONE-AI/mic3-twinlitho/blob/main/docs/TwinLitho_Report.pdf",
      video: "https://www.youtube.com/watch?v=nv4FLpGgvqs",
    },
  },

  {
    id: "sample-instrument-beam",
    challenge: "Challenge 1.10 · TEM-view",
    title: "Sample, Instrument or Beam?",
    tagline: "Telling real change from artefacts in TEM series.",
    summary:
      "A transmission electron microscope (TEM) records five frames of one specimen, 2 s apart, with a log of the stage positions. When the image changes, was it the real sample, an instrument fault (focus or astigmatism step, unlogged drift, detector defect) or beam damage? For every pair of frames we fit one transformation, a mix of blur, astigmatism, line smear and shift with strengths found by least squares, and a short ladder of physics-based rules reads the cause, the first frame it appears in and a confidence flag. Only the rule thresholds are learned, by 5-fold cross-validation, so every answer traces back to one value and one threshold. All data is simulated with the TEM-view simulator.",
    result: {
      value: "28/30",
      text: "labelled test recordings correct, against 17 for the official baseline (challenge score 87.7 against 51.2). On 120 simulated validation recordings never used for tuning: 113 correct, against 56.",
    },
    figure: {
      src: "assets/figures/sample-instrument-beam-results.png",
      alt: "Three panels. Bar chart of scores: ours 87.7 on the test set and 94.4 on validation, the baseline 51.2 and 42.2, always answering sample 15.7 and 18.5. Line chart of percent correct against frames given, 3 to 5: ours rises to about 93 percent from four frames on, the baseline stays between 30 and 57 percent. Panel titled rarely confidently wrong: dot grids of every answer, mostly green correct dots with two wrong test answers and a few wrong validation answers.",
      caption:
        "Report FIG. 2. (a) Score on the 30 labelled test recordings and the 120 validation recordings. (b) Percent correct when only 3, 4 or 5 frames are given. (c) Every answer of ours, filled when the model was sure: rarely confidently wrong.",
      width: 1974,
      height: 907,
    },
    links: {
      code: "https://github.com/TEAM-ONE-AI/tem-sample-instrument-beam-classifier",
      report: "https://github.com/TEAM-ONE-AI/tem-sample-instrument-beam-classifier/blob/main/docs/Sample_Instrument_Beam_Report.pdf",
      video: "https://www.youtube.com/watch?v=gfqbRAwf8I4",
    },
  },

  {
    id: "afm-thermal-drift-twin",
    challenge: "Challenge 2.10",
    title: "When Heat Bends the Image",
    tagline: "A digital twin of thermal drift in atomic force microscopy.",
    summary:
      "Heating the stage of an atomic force microscope (AFM) makes its parts expand at different rates, so the sample moves under the tip by hundreds of nanometres while the image is recorded line by line. Our twin is a small physics model of six parts linked by heat paths, each moving the sample a fixed number of nanometres per kelvin. It is calibrated once per microscope from ordinary scans taken during one heating run, then forecasts the drift of any later heating plan before the run starts. We test it blind on 60 simulated microscopes with hidden parameters, most of them built differently from the twin.",
    result: {
      value: "2.6 nm",
      text: "of height drift missed per 4-minute scan (median of 60 fresh hidden microscopes), against 353 nm when assuming the drift keeps its speed. Sideways: 0.55 nm against 58 nm. All microscopes are simulated.",
    },
    uses: [
      {
        title: "Before the run: plan the heating",
        text: "Try heating plans on the twin. To heat by 40 K, it predicts 840 nm of height drift during a scan taken right away, 268 nm after heating ten times slower, and 19 nm after heating fast and then waiting 41 minutes.",
      },
      {
        title: "During the scan: steer the tip",
        text: "Move the tip by the forecast drift as it scans, so it stays over the spot it should image.",
      },
      {
        title: "After the scan: repair the image",
        text: "Move each pixel of a finished image back to where the tip really was. With steering or repair there is no need to wait: heating fast and scanning at once leaves 23 nm of height and 3.1 nm of sideways drift, instead of 864 and 60 nm.",
      },
    ],
    figure: {
      src: "assets/figures/afm-thermal-drift-twin-model.gif",
      alt: "Animation in four panels. Heating: a temperature programme rises, holds and falls, with four slower temperature sensor curves. Microscope: a side view of an AFM whose stage, sample and holder darken as they warm. Drift: x, y and z drift curves grow during heating and relax afterwards. Image: the simulated scan of a striped surface distorts while heating and recovers as it cools.",
      width: 1520,
      height: 528,
    },
    links: {
      code: "https://github.com/TEAM-ONE-AI/afm-thermal-drift-twin",
      report: "https://github.com/TEAM-ONE-AI/afm-thermal-drift-twin/blob/main/docs/Thermal_Drift_Twin_Report.pdf",
      video: "https://www.youtube.com/watch?v=1kSMFm39PZc",
    },
  },
  {
    id: "know-when-to-stop",
    challenge: "Challenge 3.19",
    title: "Know When to Stop",
    tagline: "Can AI decide when a microscope has seen enough?",
    summary:
      "We measure the eutectic carbide area fraction in high-chromium cast iron from scanning electron microscopy (SEM) images. Every measurement starts from one fast backscattered-electron image; other detector views cost more dwell time. A statistical pixel classifier and frozen DINOv2 features estimate the fraction, and a ridge model predicts, before acquiring anything, how much each extra view would reduce the error. The agent requests a view only when that predicted gain exceeds its cost. Each of three specimen states is held out in turn.",
    result: {
      value: "5.72 pp",
      text: "mean absolute error of the carbide fraction with adaptive acquisition over 133 image groups (36 extra images), against 6.76 pp from the first image alone and 6.16 pp for random extra images at the same cost. Reliable stopping within 5 pp remains unresolved.",
    },
    figure: {
      src: "assets/figures/know-when-to-stop-overview.png",
      alt: "Three panels. Bar chart of mean absolute error: initial image 6.756, random acquisition 6.163 and adaptive acquisition 5.717 percentage points, both at 1.259 times the cost. A two-by-two table of decisions against hindsight benefit: 21 acquired and improved, 15 acquired and worsened, 44 skipped that would have improved, 53 skipped that would have worsened. Mean error change for each group: plus 8.13 for selected benefit, minus 1.75 selected harm, plus 2.65 missed benefit, minus 2.45 avoided harm.",
      caption:
        "Repository overview figure. Left: region-balanced error of the carbide fraction; random and adaptive acquisition have the same relative cost. Centre: acquire-or-skip decisions against the benefit seen in hindsight. Right: the views it chooses help more on average (+8.13 pp) than the ones it misses (+2.65 pp).",
      width: 2376,
      height: 720,
    },
    links: {
      code: "https://github.com/TEAM-ONE-AI/mic3-know-when-to-stop",
      report: "https://github.com/TEAM-ONE-AI/mic3-know-when-to-stop/blob/main/reports/report.pdf",
      video: "https://www.youtube.com/watch?v=rIn-e_LF0yo",
    },
  },

  {
    id: "force-curve-reconstruction",
    challenge: "Challenge 1.14 · Nanosurf",
    title: "Force Curve Reconstruction",
    tagline: "Preserving sharp features from sparse AFM measurements.",
    summary:
      "In nanomechanical mapping, an atomic force microscope (AFM) records a force curve at every pixel as the probe approaches and retracts. The data link has a fixed bandwidth, so faster actuation leaves fewer samples per curve: about 100 instead of 612. We keep evenly spaced samples and rebuild the rest of each curve, comparing interpolation with ridge regression that also uses the four neighbouring curves and a CNN that learns its residual. Seven scans are each held out in turn.",
    result: {
      value: "73%",
      text: "lower error than shape-preserving cubic interpolation on the sharpest 1% of missing points with 95.9% of each curve removed (spatial CNN), and 55% lower with 83.7% removed (spatial ridge). The data were undersampled after measurement, not acquired at higher speed.",
    },
    figure: {
      src: "assets/figures/force-curve-reconstruction-overview.png",
      alt: "Three panels. Log-scale line chart of relative RMS error against the percentage of samples removed, from 50 to 98 percent: linear and PCHIP interpolation sit above ridge, spatial ridge and the spatial CNN, and all rise steeply past 90 percent. Bar charts of error on the sharpest 1 percent of points: at 83.7 percent removed, linear 511, PCHIP 300 and spatial ridge 135 piconewtons; at 95.9 percent removed, linear 3,978, PCHIP 3,635 and spatial CNN 987 piconewtons.",
      caption:
        "Repository overview figure. Left: whole-curve error against the share of samples removed, median over seven held-out scans. Centre and right: mean absolute error on the highest-curvature 1% of missing positions, where the learned methods help most.",
      width: 2160,
      height: 684,
    },
    links: {
      code: "https://github.com/TEAM-ONE-AI/mic3-force-curve-reconstruction",
      report: "https://github.com/TEAM-ONE-AI/mic3-force-curve-reconstruction/blob/main/report.pdf",
      video: "https://www.youtube.com/watch?v=qBTWhtaZz64",
    },
  },

  {
    id: "ising-descriptors",
    challenge: "Challenge 2.6",
    title: "Learning Atomic Descriptors from Ising Images",
    tagline: "Can AI rediscover which atomic interactions matter from images alone?",
    summary:
      "An atomic descriptor is a compact numerical summary of local structure. Textbook Ising descriptors fix in advance which neighbours interact and which are equivalent by symmetry, which fails when the interaction changes. From unlabelled synthetic scanning tunnelling microscopy (STM)-like images, we register the lattice, estimate a soft atomic state for each site and fit an interaction model over 12 candidate pair offsets. An offset is kept only when two independent image banks agree, and offsets with practically equal coefficients are pooled into one descriptor.",
    result: {
      value: "0.990",
      text: "R² for one discovered pair descriptor on 1,000 unseen images, exactly matching a physics-selected descriptor. Exact interaction support in 15 of 15 cases across five interaction families, exact grouping in 14. All images are synthetic.",
    },
    figure: {
      src: "assets/figures/ising-descriptors-overview.png",
      alt: "Three panels. Scatter plot of predicted against true signed interaction strength for 1,000 test images, lying tightly on the diagonal with R squared 0.9903. Line chart of cross-validated error against training images: the learned or physics pair stays near 0.042, the physics codebook slightly above, visual k-means much higher at 0.11 to 0.14. Bar chart of median inference time: learned pair 10.60, physics pair 10.64, all pairs 11.19, physics codebook 13.13 and visual k-means 14.68 milliseconds.",
      caption:
        "Repository overview figure. Left: predicted against true interaction strength on 1,000 independent test images. Centre: cross-validated error as the training set grows, chosen using training data only. Right: median image-to-prediction time from a separate timing study.",
      width: 2358,
      height: 740,
    },
    links: {
      code: "https://github.com/TEAM-ONE-AI/mic3-ising-descriptor-learning",
      report: "https://github.com/TEAM-ONE-AI/mic3-ising-descriptor-learning/blob/main/reports/report.pdf",
      video: "https://www.youtube.com/watch?v=NZlzG7Ib-Os",
    },
  },
];

/*
 * Team section. Leave a list empty to hide it.
 *   members: { name: "...", role: "optional", url: "optional profile link",
 *              links: optional list of { label, url }, shown under the name }
 *   social:  { label: "Bluesky", url: "https://..." }  Add only links the team has approved.
 */
window.TEAM = {
  members: [
    {
      name: "Eduard A. Duta-Costache",
      links: [
        { label: "Github", url: "https://github.com/edudc" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/eduard-andrei-duta-costache/" },
        { label: "ORCID", url: "https://orcid.org/0009-0002-3925-481X" },
        { label: "Scholar", url: "https://scholar.google.com/citations?user=jnEkLHYAAAAJ&hl=en" },
      ],
    },
    {
      name: "John Tember",
      links: [
      ],
    },
    {
      name: "Anders Källberg",
      links: [
        { label: "Github", url: "https://github.com/AndersKallberg" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/anderskallberg/" },
        { label: "ORCID", url: "https://orcid.org/0009-0000-1156-6622" },
        { label: "Scholar", url: "https://scholar.google.com/citations?user=5L-8U_sAAAAJ&hl=en" },
      ],
    },
  ],
  social: [],
};
