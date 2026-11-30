// char19.bundle.js: GrowKaz Character 19 cast (window.C19), bundled for the SVG kit (_kit/char19). Rebuild: bash _kit/char19/build.sh
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../../../../Documents/YouTube Content/_Studio Kit/growkaz/engine/cast19/rig.js
  var require_rig = __commonJS({
    "../../../../Documents/YouTube Content/_Studio Kit/growkaz/engine/cast19/rig.js"(exports, module) {
      (function(root) {
        "use strict";
        function createRig(look = {}) {
          const clamp2 = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
          const lerp2 = (a, b, t) => a + (b - a) * t;
          const smooth = (v) => {
            v = clamp2(v);
            return v * v * (3 - 2 * v);
          };
          const TAU5 = Math.PI * 2;
          const COLORS = {
            skin: "#ffdab9",
            skinShadow: "#deaa88",
            skinLight: "#ffe8d3",
            hair: "#302326",
            hairLight: "#975a39",
            tee: "#303950",
            pants: "#383438",
            pantsShadow: "#302d32",
            seam: "#28252c",
            shoe: "#fff1d5",
            sole: "#c8bca9",
            eye: "#fff6e8",
            ...look.colors
          };
          const baseEmotion = {
            eyeL: 1,
            eyeR: 1,
            browL: 0,
            browR: 0,
            browYL: 0,
            browYR: 0,
            lookX: 0,
            lookY: 0,
            curve: 0.07,
            width: 0.33,
            open: 0,
            asym: 0,
            tears: 0,
            sweat: 0,
            blush: 0,
            lowerLid: 0
          };
          const EMOTIONS = {
            deadpan: { eyeL: 0.43, eyeR: 0.48, lookX: 0.68, curve: -0.015, width: 0.24 },
            teasing: { eyeL: 0.58, eyeR: 0.93, browYR: -0.14, lookX: -0.72, curve: 0.19, asym: 0.26 },
            stifledLaugh: { eyeL: 0.31, eyeR: 0.37, lowerLid: 0.45, curve: 0.34, width: 0.22, asym: 0.12, blush: 0.55 },
            mockShock: { eyeL: 1.65, eyeR: 0.88, browYL: -0.21, browYR: -0.09, open: 0.32, width: 0.19, lookX: 0.48 },
            caughtOut: { eyeL: 1.22, eyeR: 1.28, lookX: -0.95, curve: -0.02, width: 0.21, sweat: 0.8 },
            smugAside: { eyeL: 0.46, eyeR: 0.5, browYL: -0.12, lookX: 0.95, curve: 0.12, asym: 0.32 },
            neutral: {},
            friendly: { curve: 0.16 },
            happy: { curve: 0.24, eyeL: 0.85, eyeR: 0.85, lowerLid: 0.15 },
            joy: { curve: 0.3, open: 0.2, eyeL: 0.65, eyeR: 0.65, browYL: -0.07, browYR: -0.07 },
            laugh: { curve: 0.35, open: 0.48, eyeL: 0.2, eyeR: 0.2, lowerLid: 0.3 },
            smirk: { curve: 0.15, asym: 0.16, eyeL: 0.8, browR: -0.12 },
            proud: { curve: 0.2, eyeL: 0.8, eyeR: 0.8, browYL: -0.06, browYR: -0.06 },
            confident: { curve: 0.13, eyeL: 0.88, eyeR: 0.88, browL: 0.03, browR: -0.03 },
            determined: { curve: -0.02, browL: 0.18, browR: -0.18, eyeL: 0.8, eyeR: 0.8 },
            focused: { curve: 0, eyeL: 0.67, eyeR: 0.67, browL: 0.12, browR: -0.12 },
            curious: { eyeL: 1.1, eyeR: 1.1, browYL: -0.12, browYR: -0.12, curve: 0.02, lookX: 0.5 },
            thinking: { lookX: 0.7, lookY: -0.6, curve: 0, asym: 0.04, browL: -0.07, browR: -0.1 },
            confused: { browYL: -0.15, browR: -0.17, curve: -0.04, asym: 0.08, eyeR: 0.72 },
            skeptical: { eyeL: 0.68, eyeR: 0.86, browYL: -0.16, browYR: 0.03, curve: 0, asym: -0.05 },
            suspicious: { eyeL: 0.58, eyeR: 0.58, lookX: 0.8, curve: 0, browL: 0.1, browR: -0.1 },
            worried: { browL: -0.17, browR: 0.17, browYL: -0.04, browYR: -0.04, curve: -0.17, eyeL: 1.1, eyeR: 1.1 },
            nervous: { browL: -0.12, browR: 0.12, curve: -0.04, asym: 0.06, sweat: 0.7, open: 0.04 },
            afraid: { eyeL: 1.5, eyeR: 1.5, browL: -0.15, browR: 0.15, open: 0.25, curve: -0.17 },
            shocked: { eyeL: 1.7, eyeR: 1.7, browYL: -0.2, browYR: -0.2, open: 0.48, width: 0.22 },
            surprised: { eyeL: 1.4, eyeR: 1.4, browYL: -0.16, browYR: -0.16, open: 0.25, width: 0.22 },
            awe: { eyeL: 1.4, eyeR: 1.4, browYL: -0.15, browYR: -0.15, open: 0.19, curve: 0.12 },
            sad: { browL: -0.18, browR: 0.18, curve: -0.22, eyeL: 0.8, eyeR: 0.8, lookY: 0.3 },
            disappointed: { browL: -0.12, browR: 0.12, curve: -0.16, eyeL: 0.65, eyeR: 0.65, lookY: 0.3 },
            tired: { eyeL: 0.38, eyeR: 0.38, browYL: 0.03, browYR: 0.03, curve: -0.06 },
            sleepy: { eyeL: 0.14, eyeR: 0.14, open: 0.12, curve: 0, width: 0.22 },
            bored: { eyeL: 0.45, eyeR: 0.45, curve: -0.03, lookX: 0.6 },
            annoyed: { eyeL: 0.7, eyeR: 0.7, browL: 0.18, browR: -0.18, curve: -0.09 },
            angry: { browL: 0.28, browR: -0.28, eyeL: 0.78, eyeR: 0.78, curve: -0.2 },
            furious: { browL: 0.35, browR: -0.35, eyeL: 0.7, eyeR: 0.7, curve: -0.22, open: 0.26, width: 0.37 },
            embarrassed: { blush: 0.7, lookY: 0.45, lookX: -0.5, curve: 0.04, asym: 0.08, browL: -0.08, browR: 0.08 },
            shy: { blush: 0.5, eyeL: 0.8, eyeR: 0.8, curve: 0.12, lookX: -0.7, lookY: 0.25 },
            grateful: { curve: 0.23, eyeL: 0.78, eyeR: 0.78, browL: -0.08, browR: 0.08 },
            relieved: { eyeL: 0.55, eyeR: 0.55, curve: 0.2, browYL: -0.04, browYR: -0.04 },
            excited: { curve: 0.32, open: 0.22, eyeL: 1.3, eyeR: 1.3, browYL: -0.16, browYR: -0.16 },
            hopeful: { curve: 0.16, lookY: -0.35, eyeL: 1.1, eyeR: 1.1, browL: -0.06, browR: 0.06 },
            disgusted: { eyeL: 0.65, eyeR: 0.65, browL: 0.13, browR: -0.13, curve: -0.12, asym: 0.13 },
            crying: { eyeL: 0.2, eyeR: 0.2, browL: -0.22, browR: 0.22, curve: -0.25, open: 0.1, tears: 1 },
            pain: { eyeL: 0.12, eyeR: 0.4, browL: 0.15, browR: -0.15, curve: -0.2, open: 0.16 },
            wink: { eyeL: 0.08, eyeR: 1, curve: 0.2, asym: 0.08 },
            mischievous: { eyeL: 0.65, eyeR: 0.8, browYL: -0.1, curve: 0.2, asym: 0.15 }
          };
          const PHONEMES = {
            rest: { open: 0, width: 0.33 },
            A: { open: 0.55, width: 0.34 },
            E: { open: 0.22, width: 0.48 },
            I: { open: 0.12, width: 0.45 },
            O: { open: 0.44, width: 0.23 },
            U: { open: 0.25, width: 0.2 },
            F: { open: 0.1, width: 0.36 },
            M: { open: 0, width: 0.3 },
            L: { open: 0.32, width: 0.34 },
            W: { open: 0.17, width: 0.2 }
          };
          function emotion(name = "neutral") {
            return { ...baseEmotion, ...EMOTIONS[name] };
          }
          function blendEmotion(from, to, progress) {
            const a = typeof from === "string" ? emotion(from) : { ...baseEmotion, ...from };
            const b = typeof to === "string" ? emotion(to) : { ...baseEmotion, ...to };
            return Object.fromEntries(Object.keys(baseEmotion).map((k) => [k, lerp2(a[k], b[k], smooth(progress))]));
          }
          const POSE_NAMES = [
            "idle",
            "walk",
            "run",
            "sneak",
            "tiptoe",
            "stop",
            "turn",
            "wave",
            "point",
            "pointUp",
            "explain",
            "shrug",
            "think",
            "crossArms",
            "handsHips",
            "handsPockets",
            "thumbsUp",
            "celebrate",
            "facepalm",
            "recoil",
            "crouch",
            "kneel",
            "sit",
            "standUp",
            "jump",
            "land",
            "pickUp",
            "carry",
            "push",
            "pull",
            "bow",
            "climb",
            "hug",
            "makeBed",
            "reach",
            "openDoor",
            "pressButton",
            "salute",
            "clap",
            "phone",
            "sadWalk",
            "talk"
          ];
          function defaultPose() {
            return {
              hip: [0, -323],
              lean: 0,
              headTilt: 0,
              yaw: 0.18,
              handL: [-100, -320],
              handR: [100, -320],
              footL: [-35, -24],
              footR: [35, -24],
              bendArmL: 1,
              bendArmR: -1,
              bendLegL: 1,
              bendLegR: -1,
              gestureL: "relaxed",
              gestureR: "relaxed",
              headNod: 0
            };
          }
          function motion(name = "idle", time = 0, options = {}) {
            const p = defaultPose(), t = Math.max(0, time), phase = t * TAU5;
            p.action = name;
            p.actingTime = t;
            const pulse = Math.sin(t * 2.2), settle = smooth(t / 0.45);
            p.hip[1] += pulse * 1.1;
            p.handL[1] += pulse * 1.3;
            p.handR[1] += pulse * 1.3;
            p.headTilt = Math.sin(t * 0.9) * 0.012;
            if (["walk", "run", "sneak", "tiptoe", "sadWalk", "climb"].includes(name)) {
              const run = name === "run", sneak = name === "sneak", sad = name === "sadWalk";
              const frequency = run ? 1.65 : sneak ? 0.58 : sad ? 0.65 : 0.95;
              const ph = phase * frequency;
              const stride = run ? 100 : sneak ? 52 : 86, lift = run ? 58 : sneak ? 18 : 28;
              const stance = run ? 0.43 : sneak ? 0.72 : 0.64;
              const foot = (v, side) => {
                const u = (v / TAU5 % 1 + 1) % 1;
                const planted = u < stance;
                const q = planted ? u / stance : (u - stance) / (1 - stance);
                const x = side * 24 + (planted ? lerp2(stride, -stride, q) : lerp2(-stride, stride, smooth(q)));
                const y = -24 - (planted ? 0 : Math.sin(q * Math.PI) * lift);
                return [x, name === "climb" ? y - x * 0.4 : y];
              };
              p.footL = foot(ph, -1);
              p.footR = foot(ph + Math.PI, 1);
              p.hip = [Math.sin(ph) * 2, (run ? -286 : sneak ? -275 : -299) - Math.abs(Math.sin(ph)) * (run ? 12 : 4)];
              p.bendLegL = -1;
              p.bendLegR = -1;
              p.travelX = t * 2 * stride * frequency / stance;
              p.contactL = ph / TAU5 % 1 < stance;
              p.contactR = (ph / TAU5 + 0.5) % 1 < stance;
              p.lean = run ? 0.17 : sneak ? 0.17 : sad ? 0.1 : 0.035;
              p.headTilt = sad ? 0.14 : run ? -0.07 : 0.015 * Math.sin(ph - 0.35);
              p.gaitPhase = ph;
              p.yaw = Math.PI / 2;
              for (const side of ["L", "R"]) {
                const sign = side === "L" ? -1 : 1;
                const beat = ph + (side === "L" ? Math.PI : 0);
                const amplitude = run ? 0.83 : sad ? 0.27 : sneak ? 0.32 : 0.46;
                const upper = amplitude * Math.cos(beat - 0.12) - 0.11;
                const lower = upper + (run ? 1.12 : 0.3) + 0.18 * Math.cos(beat - 0.54);
                const shoulder = add(p.hip, rotate([sign * 71, -222], p.lean));
                const elbow = add(shoulder, [122 * Math.sin(upper), 122 * Math.cos(upper)]);
                p["hand" + side] = add(elbow, [112 * Math.sin(lower), 112 * Math.cos(lower)]);
                p["bendArm" + side] = 1;
              }
              if (name === "tiptoe") {
                p.hip[1] -= 12;
                p.footL[1] -= 12;
                p.footR[1] -= 12;
              }
            }
            const apply = (o) => Object.assign(p, o);
            switch (name) {
              case "stop":
                apply({ lean: -0.12 * (1 - smooth(t)), handL: [-120, -325], handR: [120, -330], footL: [-65, -24], footR: [52, -24] });
                break;
              case "turn":
                p.yaw = Math.sin(t * 0.8) * Math.PI;
                break;
              case "wave":
                p.handR = [142 + Math.sin(t * 5.4) * 18, -594];
                p.gestureR = "open";
                p.headTilt = -0.035;
                break;
              case "point":
                p.handR = [272, -465];
                p.gestureR = "point";
                p.lean = 0.035;
                break;
              case "pointUp":
                p.handR = [177, -686];
                p.gestureR = "point";
                p.headTilt = -0.06;
                break;
              case "explain":
                p.handL = [-183, -445 + Math.sin(t * 3) * 7];
                p.handR = [181, -425 - Math.sin(t * 3) * 9];
                p.gestureL = "open";
                p.gestureR = "open";
                break;
              case "shrug":
                p.handL = [-182, -500];
                p.handR = [182, -500];
                p.gestureL = "open";
                p.gestureR = "open";
                p.hip[1] -= 3;
                break;
              case "think":
                p.handR = [32, -576];
                p.handL = [-15, -425];
                p.headTilt = -0.065;
                break;
              case "crossArms":
                p.handR = [-57, -451];
                p.handL = [61, -439];
                break;
              case "handsHips":
                p.handL = [-63, -354];
                p.handR = [63, -354];
                break;
              case "handsPockets":
                p.handL = [-40, -314];
                p.handR = [40, -314];
                break;
              case "thumbsUp":
                p.handR = [151, -488];
                p.gestureR = "thumb";
                p.headTilt = -0.03;
                break;
              case "celebrate":
                p.handL = [-166, -676];
                p.handR = [166, -676];
                p.gestureL = "fist";
                p.gestureR = "fist";
                p.hip[1] -= Math.max(0, Math.sin(t * 5)) * 8;
                break;
              case "facepalm":
                p.handR = [16, -620];
                p.headTilt = 0.1;
                p.lean = 0.04;
                break;
              case "recoil":
                p.lean = -0.15;
                p.handL = [-147, -508];
                p.handR = [147, -508];
                p.gestureL = "open";
                p.gestureR = "open";
                p.footL = [-65, -24];
                p.footR = [67, -24];
                break;
              case "crouch":
                p.hip = [0, -190];
                p.lean = 0.18;
                p.footL = [-93, -24];
                p.footR = [93, -24];
                p.handL = [-108, -160];
                p.handR = [108, -160];
                break;
              case "kneel":
                p.hip = [-30, -180];
                p.footL = [-140, -24];
                p.footR = [146, -24];
                p.bendLegR = 1;
                p.handL = [-105, -242];
                p.handR = [116, -221];
                p.lean = 0.08;
                break;
              case "sit":
                p.hip = [-60, -180];
                p.footL = [100, -24];
                p.footR = [140, -24];
                p.bendLegL = -1;
                p.bendLegR = -1;
                p.handL = [-25, -210];
                p.handR = [50, -210];
                p.yaw = 0.95;
                p.lean = 0.015;
                break;
              case "standUp": {
                const phase2 = t % 4 / 4;
                const k = smooth(phase2 < 0.5 ? phase2 * 2 : (1 - phase2) * 2);
                p.hip = [lerp2(-60, 44, k), lerp2(-180, -313, k)];
                p.lean = 0.28 * Math.sin(k * Math.PI);
                p.handL = [lerp2(-25, -105, k), lerp2(-210, -310, k)];
                p.handR = [lerp2(50, 105, k), lerp2(-210, -310, k)];
                p.footL = [70, -24];
                p.footR = [90, -24];
                p.bendLegL = -1;
                p.bendLegR = -1;
                break;
              }
              case "jump": {
                const q = t % 2.5;
                const load = smooth(q / 0.45), flight = clamp2((q - 0.45) / 0.85);
                const h = q < 0.45 ? 28 * load : q < 1.3 ? -110 * Math.sin(flight * Math.PI) : 20 * Math.sin(Math.PI * clamp2((q - 1.3) / 0.4));
                p.hip[1] += h;
                p.footL[1] += Math.min(0, h);
                p.footR[1] += Math.min(0, h);
                p.handL = [-115, -350 - Math.max(0, -h) * 1.8];
                p.handR = [115, -350 - Math.max(0, -h) * 1.8];
                break;
              }
              case "land":
                p.hip[1] += 45 * (1 - smooth(t / 0.7));
                p.footL = [-67, -24];
                p.footR = [67, -24];
                p.handL = [-128, -275];
                p.handR = [128, -275];
                break;
              case "pickUp": {
                const k = Math.sin(Math.PI * clamp2(t % 3 / 2.3));
                p.hip[1] += 110 * k;
                p.lean = 0.7 * k;
                p.headTilt = 0.1 * k;
                p.handL = [lerp2(-105, 140, k), lerp2(-310, -205, k)];
                p.handR = [lerp2(105, 230, k), lerp2(-310, -205, k)];
                p.footL = [-80, -24];
                p.footR = [80, -24];
                break;
              }
              case "carry":
                p.handL = [-94, -391];
                p.handR = [100, -391];
                break;
              case "push":
                p.lean = 0.24;
                p.handL = [-30, -432];
                p.handR = [239, -452];
                p.footL = [-95, -24];
                p.footR = [85, -24];
                p.gestureR = "open";
                break;
              case "pull":
                p.lean = -0.18;
                p.handL = [-26, -422];
                p.handR = [219, -441];
                p.footL = [-94, -24];
                p.footR = [70, -24];
                p.gestureR = "fist";
                break;
              case "bow":
                p.lean = 0.55 * Math.sin(Math.PI * clamp2(t % 3 / 2.4));
                p.headTilt = 0.1;
                p.handL = [-83, -327];
                p.handR = [83, -327];
                break;
              case "reach":
                p.handR = [232, -594];
                p.lean = 0.11;
                p.gestureR = "open";
                break;
              case "openDoor":
                p.handR = [lerp2(244, 130, smooth(t % 2 / 1.2)), -432];
                p.lean = -0.05 * smooth(t);
                p.gestureR = "fist";
                break;
              case "pressButton":
                p.handR = [lerp2(166, 245, smooth(t % 2 / 0.5)), -475];
                p.gestureR = "point";
                break;
              case "salute":
                p.handR = [70, -637];
                p.gestureR = "open";
                break;
              case "clap": {
                const x = 28 + (0.5 - 0.5 * Math.cos(t * 9)) * 65;
                p.handL = [-x, -464];
                p.handR = [x, -464];
                p.gestureL = "open";
                p.gestureR = "open";
                break;
              }
              case "phone":
                p.handR = [82, -584];
                p.headTilt = -0.04;
                break;
              case "sadWalk":
                break;
              case "talk":
                p.handR = [151, -418 + Math.sin(t * 3) * 13];
                p.handL = [-110, -315];
                p.headNod = Math.sin(t * 3.2) * 0.04;
                p.gestureR = "open";
                break;
            }
            if (options.yaw !== void 0) p.yaw = options.yaw;
            if (options.hip) p.hip = options.hip.slice();
            return p;
          }
          function blendPose(a, b, t) {
            const k = smooth(t), out = {};
            for (const key of Object.keys(a)) {
              if (Array.isArray(a[key])) out[key] = a[key].map((v, i) => lerp2(v, b[key][i], k));
              else if (typeof a[key] === "number") out[key] = lerp2(a[key], b[key], k);
              else out[key] = k < 0.5 ? a[key] : b[key];
            }
            out.mix = { a, b, k: clamp2(t) };
            return out;
          }
          function rotate(p, a) {
            return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
          }
          function add(a, b) {
            return [a[0] + b[0], a[1] + b[1]];
          }
          function ik(a, target, l1, l2, bend) {
            const dx = target[0] - a[0], dy = target[1] - a[1], requested = Math.hypot(dx, dy);
            const d = clamp2(requested, Math.abs(l1 - l2) + 0.1, l1 + l2 - 0.1), axis = Math.atan2(dy, dx);
            const q = axis + bend * Math.acos(clamp2((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
            const end = [a[0] + Math.cos(axis) * d, a[1] + Math.sin(axis) * d];
            return { a: a.slice(), b: [a[0] + Math.cos(q) * l1, a[1] + Math.sin(q) * l1], c: end, requested, clamped: requested > d + 0.1 };
          }
          function skeleton(p) {
            const hip = p.hip, shL = add(hip, rotate([-71, -222], p.lean)), shR = add(hip, rotate([71, -222], p.lean));
            return {
              hip,
              shL,
              shR,
              head: add(hip, rotate([0, -313], p.lean)),
              armL: ik(shL, p.handL, 122, 112, p.bendArmL),
              armR: ik(shR, p.handR, 122, 112, p.bendArmR),
              legL: ik(add(hip, [-32, 0]), p.footL, 155, 146, p.bendLegL),
              legR: ik(add(hip, [32, 0]), p.footR, 155, 146, p.bendLegR)
            };
          }
          function actingArm(p, side) {
            const sign = side === "L" ? -1 : 1, R2 = side === "R";
            const relax = [[sign * 0.13, -0.04, 0.99], [sign * 0.07, 0.16, 0.98]];
            const phase = p.actingTime || 0, soft = Math.sin(phase * 1.7 + sign) * 0.025;
            const rest = [relax[0], [sign * 0.07, 0.17 + soft, 0.98]];
            const low = (u, f) => [[sign * u[0], u[1], u[2]], [sign * f[0], f[1], f[2]]];
            switch (p.action) {
              case "idle":
              case "talk":
              case "turn":
              case "stop":
              case "land":
                return rest;
              case "explain":
                return R2 ? low([0.16, 0.1, 0.98], [0.18, 0.62, 0.72 + soft]) : rest;
              case "shrug":
                return low([0.22, 0, 0.97], [0.42, 0.4, 0.8]);
              case "think":
              case "conceal":
                return R2 ? low([0.14, 0.26, 0.95], [-0.45, 0.72, 0.05]) : low([0.12, 0.16, 0.98], [-0.55, 0.6, 0.55]);
              case "facepalm":
              case "salute":
                return R2 ? low([0.14, 0.3, 0.94], [-0.3, 0.8, -0.2]) : rest;
              case "phone":
                return R2 ? low([0.14, 0.28, 0.95], [-0.2, 0.92, 0.1]) : rest;
              case "point":
              case "pressButton":
              case "openDoor":
                return R2 ? low([0.2, 0.34, 0.92], [0.14, 0.98, 0.12]) : rest;
              case "reach":
              case "pointUp":
                return R2 ? low([0.24, 0.4, 0.88], [0.16, 0.95, -0.12]) : rest;
              case "thumbsUp":
                return R2 ? low([0.18, 0.28, 0.94], [0.1, 0.8, 0.02]) : rest;
              case "wave":
                return R2 ? low([0.34, 0.14, 0.93], [0.3 + 0.14 * Math.sin(phase * 5), 0.4, -0.34]) : rest;
              case "celebrate":
                return low([0.24, 0.18, 0.95], [-0.04, 0.78, -0.08]);
              case "recoil":
                return low([0.26, 0.06, 0.96], [0.1, 0.82, 0.16]);
              case "hug":
                return low([0.2, 0.62, 0.76], [-0.3, 0.92, 0.05]);
              case "makeBed":
              case "carry":
              case "push":
              case "pull":
              case "pickUp":
                return low([0.16, 0.42, 0.89], [-0.12, 0.94, 0.24]);
              case "crossArms":
                return low([0.14, 0.2, 0.97], [-0.85, 0.45, 0.1]);
              case "handsHips":
                return low([0.42, -0.1, 0.9], [-0.6, 0.1, 0.76]);
              case "handsPockets":
                return low([0.12, 0.02, 0.99], [-0.2, 0.22, 0.95]);
              case "clap":
                return low([0.18, 0.3, 0.94], [-0.45 - 0.18 * Math.cos(phase * 8), 0.82, -0.05]);
              case "bow":
                return rest;
              case "sit":
              case "standUp": {
                const standing = p.action === "sit" ? 0 : clamp2((-p.hip[1] - 180) / 133);
                const lap = [[sign * 0.29, -0.16, 0.94], [-sign * 0.73, 0.56, 0.41]];
                return lap.map((dir, i) => dir.map((v, j) => lerp2(v, relax[i][j], standing)));
              }
              case "jump":
                return low([0.22, 0.12, 0.97], [0.14, 0.55, 0.82]);
              default:
                return null;
            }
          }
          function projectPose(p, sk) {
            const sine = Math.abs(Math.sin(p.yaw)), cosine = Math.cos(p.yaw);
            const seated = p.action === "sit" || p.action === "standUp";
            const gait = Number.isFinite(p.gaitPhase);
            const hipDepth = seated ? p.hip[0] : 0;
            const shoulderDepth = Math.sin(p.lean) * 222;
            const point = (lateral, depth, y) => [lateral * cosine + depth * sine, y + 0.12 * (depth * cosine + lateral * sine)];
            const out = { ...sk, hip: point(0, hipDepth, p.hip[1]) };
            out.head = point(0, hipDepth + 313 * Math.sin(p.lean), sk.head[1]);
            for (const side of ["L", "R"]) {
              const sign = side === "L" ? -1 : 1;
              const twist = gait ? sign * 7 * Math.sin(p.gaitPhase + 0.18) : 0;
              const arm = sk["arm" + side], leg = sk["leg" + side];
              const shoulder = point(sign * 71, hipDepth + shoulderDepth + twist, arm.a[1]);
              const projectArm = (joint, segment) => {
                const dx = joint[0] - arm.a[0];
                const lateral = gait ? sign * (71 + segment * 6) - dx * 0.12 : sign * 71 + dx;
                const forward = gait ? dx : seated ? segment === 1 ? 8 : 62 : Math.abs(dx) * 0.56 + (segment === 1 ? -15 : 10);
                return point(lateral, hipDepth + shoulderDepth + twist + forward, joint[1]);
              };
              const directions = actingArm(p, side);
              if (directions) {
                let joint = [sign * 71, hipDepth + shoulderDepth + twist, arm.a[1]];
                const projected = directions.map((dir, i) => {
                  const length = (i === 0 ? 122 : 112) / Math.hypot(...dir);
                  joint = joint.map((v, j) => v + dir[j] * length);
                  return point(...joint);
                });
                out["arm" + side] = { a: shoulder, b: projected[0], c: projected[1] };
              } else {
                out["arm" + side] = { a: shoulder, b: projectArm(arm.b, 1), c: projectArm(arm.c, 2) };
              }
              const projectLeg = (joint, index) => {
                if (gait) {
                  const spread = index === 2 ? 24 : 32;
                  return point(sign * spread, joint[0] - sign * spread, joint[1]);
                }
                if (seated) return point(sign * (index === 1 ? 44 : 35), joint[0], joint[1]);
                return point(joint[0], index === 1 ? 12 : index === 2 ? 6 : 0, joint[1]);
              };
              out["leg" + side] = { a: projectLeg(leg.a, 0), b: projectLeg(leg.b, 1), c: projectLeg(leg.c, 2) };
            }
            return out;
          }
          const ease5 = (v) => {
            v = clamp2(v);
            return v * v * v * (v * (v * 6 - 15) + 10);
          };
          function posed(p) {
            if (!p.mix) return projectPose(p, skeleton(p));
            const { a, b, k } = p.mix, A = posed(a), B = posed(b), K = ease5(k), K2 = ease5((k - 0.12) / 0.88);
            const mixP = (u, v, t) => [lerp2(u[0], v[0], t), lerp2(u[1], v[1], t)];
            const swing = (from, A0, A1, B0, B1, t, out) => {
              const ax = A1[0] - A0[0], ay = A1[1] - A0[1], bx = B1[0] - B0[0], by = B1[1] - B0[1], qa = Math.atan2(ay, ax), qb = Math.atan2(by, bx);
              let d = Math.atan2(Math.sin(qb - qa), Math.cos(qb - qa));
              if (Math.abs(d) > 2.5 && Math.cos(qa + d / 2) * out < 0) d -= Math.sign(d) * TAU5;
              const q = qa + d * t, len = lerp2(Math.hypot(ax, ay), Math.hypot(bx, by), t);
              return [from[0] + Math.cos(q) * len, from[1] + Math.sin(q) * len];
            };
            const sk = { ...B, hip: mixP(A.hip, B.hip, K), head: mixP(A.head, B.head, K) };
            for (const key of ["armL", "armR", "legL", "legR"]) {
              const x = A[key], y = B[key], arm = key[0] === "a", out = key.endsWith("L") ? -1 : 1, start = mixP(x.a, y.a, K);
              const mid = swing(start, x.a, x.b, y.a, y.b, K, out), end = swing(mid, x.b, x.c, y.b, y.c, arm ? K2 : K, out);
              sk[key] = { a: start, b: mid, c: arm ? end : mixP(x.c, y.c, K) };
            }
            return sk;
          }
          function softArm(g, l, width, color, shadow) {
            const q = (u, v, t) => [lerp2(u[0], v[0], t), lerp2(u[1], v[1], t)], i = q(l.a, l.b, 0.68), o = q(l.b, l.c, 0.34);
            const draw2 = (w, c) => {
              g.beginPath();
              g.moveTo(...l.a);
              g.lineTo(...i);
              g.quadraticCurveTo(...l.b, ...o);
              g.lineTo(...l.c);
              g.lineWidth = w;
              g.strokeStyle = c;
              g.lineCap = "round";
              g.lineJoin = "round";
              g.stroke();
            };
            draw2(width + 3, COLORS.seam);
            draw2(width * 0.92, color);
            line(g, [q(l.b, l.c, 0.4), q(l.b, l.c, 0.9)], width * 0.14, shadow);
          }
          function line(g, points, width, color) {
            g.beginPath();
            g.moveTo(...points[0]);
            points.slice(1).forEach((p) => g.lineTo(...p));
            g.lineWidth = width;
            g.strokeStyle = color;
            g.lineCap = "round";
            g.lineJoin = "round";
            g.stroke();
          }
          function polygon(g, pts, fill, outline = COLORS.seam, width = 2) {
            g.beginPath();
            g.moveTo(...pts[0]);
            pts.slice(1).forEach((p) => g.lineTo(...p));
            g.closePath();
            g.fillStyle = fill;
            g.fill();
            if (outline) {
              g.strokeStyle = outline;
              g.lineWidth = width;
              g.stroke();
            }
          }
          function ellipse(g, x, y, rx, ry, fill) {
            g.beginPath();
            g.ellipse(x, y, rx, ry, 0, 0, TAU5);
            g.fillStyle = fill;
            g.fill();
          }
          function limb(g, l, width, color, shadow) {
            line(g, [l.a, l.b, l.c], width + 3, COLORS.seam);
            line(g, [l.a, l.b], width, color);
            line(g, [l.b, l.c], width * 0.84, color);
            line(g, [[l.b[0] + width * 0.17, l.b[1]], [l.c[0] + width * 0.17, l.c[1] - 4]], width * 0.16, shadow);
          }
          function hand(g, wrist, elbow, gesture = "relaxed", handedness = 1) {
            g.save();
            g.translate(...wrist);
            g.rotate(Math.atan2(wrist[1] - elbow[1], wrist[0] - elbow[0]) - Math.PI / 2);
            const folded = gesture === "fist" || gesture === "thumb";
            const spread = gesture === "open" ? 1.25 : 0.6;
            g.scale(handedness, 1);
            shape(g, folded ? "M -7 -3 Q -14 1 -12 12 Q -12 22 0 23 Q 12 23 12 13 L 10 4 Q 8 -3 4 -3 Z" : "M -7 -3 Q -11 1 -11 9 L -9 15 Q -3 21 7 16 Q 12 12 9 3 L 6 -3 Z", COLORS.skin, COLORS.seam, 1.8);
            if (!folded) {
              for (let i = 0; i < 4; i++) {
                const x = -7 + i * 4.6, tip = gesture === "point" ? i === 0 ? 32 : 18 : [22, 25, 24, 20][i];
                const finger = [[x, 12], [x + (i - 1.5) * spread, tip]];
                line(g, finger, 5.1, COLORS.skinShadow);
                line(g, finger, 3.8, COLORS.skin);
              }
            }
            const thumb = [[-7, 5], [-13, gesture === "thumb" ? -6 : 12], [-14, gesture === "thumb" ? -12 : 15]];
            line(g, thumb, 6.8, COLORS.skinShadow);
            line(g, thumb, 4.8, COLORS.skin);
            g.restore();
          }
          function shoe(g, p, side) {
            g.save();
            g.translate(...p);
            g.scale(side < 0 ? -0.93 : 1, 1);
            shape(g, "M -18 -5 Q -6 0 8 -6 L 16 1 Q 18 7 29 9 Q 38 11 38 18 Q 36 22 27 22 L -18 22 Q -23 16 -18 -5 Z", COLORS.shoe);
            shape(g, "M -21 17 Q 8 21 38 16 L 38 21 Q 34 25 -19 24 Z", COLORS.sole, COLORS.seam, 1.6);
            for (let i = 0; i < 3; i++) line(g, [[7 + i * 4, 1 + i * 2], [3 + i * 4, 5 + i * 2]], 1.8, "#997f67");
            g.restore();
          }
          function shape(g, path3, fill, outline = COLORS.seam, width = 2) {
            const curve = new Path2D(path3);
            g.fillStyle = fill;
            g.fill(curve);
            if (outline) {
              g.strokeStyle = outline;
              g.lineWidth = width;
              g.stroke(curve);
            }
          }
          function torso(g, p, sk, back) {
            g.save();
            g.translate(...sk.hip);
            const side = Math.abs(Math.sin(p.yaw));
            g.rotate(p.lean * side);
            g.scale(Math.sqrt(Math.cos(p.yaw) ** 2 + 0.42 * side ** 2), 1);
            shape(g, "M -28 -236 Q 0 -224 28 -236 Q 65 -234 79 -212 L 68 -141 Q 57 -69 68 10 Q 4 24 -68 10 Q -61 -57 -72 -150 L -79 -212 Q -70 -230 -28 -236 Z", COLORS.tee);
            shape(g, "M -64 -32 Q -24 -8 41 -18 Q 10 -4 -53 -10 L -64 -12 Z", "#232b40", null);
            g.beginPath();
            g.moveTo(-28, -234);
            g.quadraticCurveTo(0, -209, 29, -234);
            g.strokeStyle = "#1f2433";
            g.lineWidth = 5;
            g.stroke();
            g.save();
            g.translate(side * 48, 0);
            g.scale(1 - side * 0.84, 1);
            const cut = look.cut;
            if (!back && (cut === "jacket" || cut === "cardigan")) {
              shape(g, "M -23 -231 L 23 -231 L 34 10 L -34 10 Z", look.accent);
              if (cut === "jacket") {
                shape(g, "M -22 -234 L -49 -219 L -34 -187 L -42 -179 L -24 -139 Z", COLORS.tee);
                shape(g, "M 22 -234 L 49 -219 L 34 -187 L 42 -179 L 24 -139 Z", COLORS.tee);
              } else for (let y = -150; y < 5; y += 36) ellipse(g, 34, y, 3, 3, look.accent);
            }
            if (cut === "overalls") {
              shape(g, "M -52 -228 L -38 -228 L -30 -175 L 32 -175 L 41 -228 L 54 -226 L 49 -163 L 61 11 Q 0 24 -62 11 L -50 -160 Z", COLORS.pants);
              shape(g, "M -23 -156 L 25 -156 L 23 -129 Q 0 -116 -22 -129 Z", COLORS.pantsShadow);
            }
            if (!back && cut === "polo") {
              shape(g, "M -28 -234 L 0 -221 L -14 -197 L -38 -221 Z", look.accent);
              shape(g, "M 28 -234 L 0 -221 L 14 -197 L 38 -221 Z", look.accent);
              shape(g, "M 30 -164 L 57 -164 L 56 -139 L 44 -134 L 30 -142 Z", COLORS.tee);
            }
            g.restore();
            if (cut === "stripe") for (let y = -165; y < -71; y += 27) line(g, [[-65, y], [65, y + 2]], 7, look.accent);
            g.restore();
          }
          function trouser(g, leg, fill) {
            const [hx, hy] = leg.a, [kx, ky] = leg.b, [fx, fy] = leg.c;
            const path3 = new Path2D();
            path3.moveTo(hx - 30, hy - 8);
            path3.lineTo(hx + 30, hy - 8);
            path3.quadraticCurveTo(kx + 31, ky - 18, kx + 29, ky + 6);
            path3.lineTo(fx + 23, fy - 6);
            path3.quadraticCurveTo(fx, fy + 1, fx - 24, fy - 6);
            path3.lineTo(kx - 26, ky + 8);
            path3.quadraticCurveTo(kx - 31, ky - 8, hx - 30, hy - 8);
            path3.closePath();
            g.fillStyle = fill;
            g.fill(path3);
            g.strokeStyle = COLORS.seam;
            g.lineWidth = 2;
            g.stroke(path3);
            line(g, [[fx - 21, fy - 13], [fx + 20, fy - 14]], 3, "#595055");
          }
          function shirtArm(g, arm, gesture, handedness) {
            const long = look.cut === "jacket" || look.cut === "cardigan";
            softArm(g, arm, long ? 32 : 23, long ? COLORS.tee : COLORS.skin, long ? COLORS.seam : COLORS.skinShadow);
            const a = arm.a, b = arm.b, angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
            g.save();
            g.translate(...a);
            g.rotate(angle);
            g.scale(Math.min(1, Math.hypot(b[0] - a[0], b[1] - a[1]) / 122), 1);
            shape(g, "M -8 -18 Q -23 -10 -19 7 Q -17 18 -5 20 L 69 23 Q 76 5 71 -21 Z", COLORS.tee);
            g.restore();
            hand(g, arm.c, b, gesture, handedness);
          }
          function drawEye(g, x, y, openness, e) {
            const h = Math.max(0.45, 8 * openness);
            g.save();
            g.translate(x, y);
            const eye4 = new Path2D();
            eye4.moveTo(-12, -h * 0.45);
            eye4.quadraticCurveTo(0, -h * 0.95, 12, -h * 0.55);
            eye4.bezierCurveTo(12, h * 1.3, -9, h * 1.5, -12, -h * 0.45);
            g.fillStyle = COLORS.eye;
            g.fill(eye4);
            g.clip(eye4);
            ellipse(g, e.lookX * 5, e.lookY * 3 - 0.8, 5.5, 8, "#241f25");
            g.restore();
            g.beginPath();
            g.moveTo(x - 12, y - h * 0.45);
            g.quadraticCurveTo(x, y - h * 0.95, x + 12, y - h * 0.55);
            g.lineWidth = 2.2;
            g.strokeStyle = COLORS.hair;
            g.stroke();
          }
          const curls = "M -40 18 Q -54 23 -51 8 Q -64 8 -58 -5 Q -69 -13 -54 -23 Q -62 -38 -45 -41 Q -47 -54 -31 -52 Q -32 -67 -13 -61 Q 2 -64 -4 -73 Q 13 -72 16 -60 Q 34 -73 37 -58 Q 49 -57 44 -47 Q 64 -48 56 -31 Q 67 -22 57 -13 Q 64 0 49 6 Q 49 18 40 18 L 30 -14 Q 19 -26 12 -26 Q 15 -12 -2 -12 Q 3 -18 -2 -27 Q -9 -18 -23 -22 Q -32 -19 -34 -7 Z";
          function head(g, x, y, p, e, options) {
            const yaw = Math.abs(p.yaw), back = Math.cos(yaw) < -0.25, profile = Math.abs(Math.sin(yaw));
            const shift = Math.sin(yaw) * 12;
            g.save();
            g.translate(x, y);
            if (look.squash) g.scale(1, 1 / look.squash);
            g.rotate(p.headTilt + p.headNod);
            const hs = look.headScale || 1;
            if (hs !== 1) g.translate(0, -(hs - 1) * 30);
            g.scale(1.68 * (look.head ? 1 : 1 - profile * 0.23) * (look.faceWidth || 1) * hs, 1.6 * (look.faceHeight || 1) * hs);
            if (look.head) {
              look.head(g, { e, shift, back, inProfile: profile > 0.91 && !back, options, skin: COLORS.skin, open: PHONEMES[options.phoneme]?.open ?? Math.max(e.open, clamp2(options.talk || 0) * 0.48) });
              g.restore();
              return;
            }
            ellipse(g, 0, -9, 52, 55, COLORS.hair);
            shape(g, "M -46 -18 C -44 -51 38 -53 46 -18 C 58 19 37 43 8 46 C -22 51 -53 31 -46 -18 Z", COLORS.skin);
            ellipse(g, -44, 6, 8, 11, COLORS.skin);
            ellipse(g, 44, 6, 8, 11, COLORS.skin);
            const inProfile = profile > 0.91 && !back;
            if (inProfile) {
              shape(g, "M -31 -32 Q 9 -56 35 -29 Q 42 -21 41 -9 L 51 3 Q 55 8 45 10 L 43 24 Q 38 44 11 45 Q -24 45 -34 15 Z", COLORS.skin);
              g.save();
              g.translate(-9, 0);
              g.scale(0.92, 1);
            }
            const style = look.hairStyle || "curls";
            if (style === "curls") {
              shape(g, curls, COLORS.hair);
              shape(g, "M -48 -29 Q -50 -42 -32 -42 Q -19 -41 -14 -55 Q -13 -39 -30 -37 Q -43 -37 -48 -29 Z", "#ae6941", null);
              shape(g, "M 2 -54 Q 21 -69 29 -56 Q 22 -61 12 -54 Q 5 -50 2 -54 Z", "#ca8351", null);
              shape(g, "M -47 -13 Q -58 -27 -40 -35 Q -45 -25 -39 -26 Q -49 -22 -47 -13 Z", "#463036", null);
              shape(g, "M 14 -39 Q 36 -56 45 -37 Q 36 -46 25 -36 Q 17 -30 14 -31 Q 23 -37 14 -39 Z", "#56383a", null);
              shape(g, "M 34 -18 Q 47 -33 55 -24 Q 46 -24 42 -12 Q 39 -6 35 -5 Q 39 -13 34 -18 Z", "#4d3337", null);
            } else {
              const cuts = {
                crop: "M -46 6 Q -60 -55 -8 -59 Q 36 -67 48 -28 L 43 5 L 34 -20 Q 12 -14 -6 -27 L -29 -19 L -36 5 Z",
                wave: "M -44 10 Q -61 -35 -38 -51 Q -21 -65 7 -58 Q 35 -73 46 -50 Q 58 -31 39 -18 Q 18 -18 5 -28 Q -10 -14 -32 -13 L -39 9 Z",
                bob: "M -45 23 Q -64 10 -54 -34 Q -47 -64 -7 -61 Q 41 -65 51 -34 Q 59 -4 49 26 L 38 17 L 32 -21 Q 9 -20 -3 -38 Q -14 -17 -36 -12 L -36 22 Z",
                bun: "M -43 6 Q -57 -31 -38 -49 Q -14 -68 17 -55 Q 49 -48 49 -12 L 40 10 L 32 -21 Q 7 -24 -9 -37 Q -23 -24 -38 -18 Z",
                fade: "M -46 1 Q -55 -38 -33 -52 Q 0 -66 29 -51 Q 48 -40 47 -9 L 38 -2 L 33 -25 Q 0 -16 -32 -26 L -38 2 Z"
              };
              if (style === "bun") ellipse(g, -38, -51, 22, 21, COLORS.hair);
              shape(g, cuts[style] || cuts.crop, COLORS.hair);
              shape(g, "M -37 -38 Q -16 -58 8 -51 Q -15 -51 -37 -36 Z", COLORS.hairLight, null);
            }
            if (inProfile) {
              g.restore();
              ellipse(g, -11, 8, 8, 11, COLORS.skin);
              line(g, [[-14, 7], [-10, 4], [-7, 7]], 1.5, COLORS.skinShadow);
            }
            if (back) {
              shape(g, "M -48 -26 Q 0 -61 47 -24 L 44 14 Q 39 29 28 33 L 29 29 Q 16 46 5 43 L 7 39 Q -9 47 -19 40 Q -42 38 -48 15 Z", COLORS.hair, null);
              if (profile > 0.3) {
                ellipse(g, 34, 10, 6, 9, COLORS.skinShadow);
                line(g, [[32, 9], [35, 6], [36, 11]], 1.2, COLORS.hairLight);
              }
              g.restore();
              return;
            }
            if (look.face) {
              look.face(g, { e, shift, inProfile, options, hair: COLORS.hair, skin: COLORS.skin, open: PHONEMES[options.phoneme]?.open ?? Math.max(e.open, clamp2(options.talk || 0) * 0.48) });
              g.restore();
              return;
            }
            if (look.stubble !== false) for (let i = -5; i <= 5; i++) {
              const sx = i * 3.8, sy = 43 - i * i * 0.12;
              line(g, [[sx, sy], [sx + 1, sy - 2]], 0.85, "#715548");
            }
            const blink = options.blink === true || options.autoBlink !== false && (options.time || 0) % 3.7 > 3.55;
            const eyeScale = blink ? 0.08 : 1;
            const nearX = 17 + shift, farX = -18 + shift;
            if (!inProfile) drawEye(g, farX, -6, e.eyeL * eyeScale * (1 - profile * 0.2), e);
            drawEye(g, nearX, -6, e.eyeR * eyeScale, e);
            const brows4 = [{ x: farX, y: -19 + e.browYL * 40, a: e.browL }, { x: nearX, y: -19 + e.browYR * 40, a: e.browR }];
            for (const b of inProfile ? brows4.slice(1) : brows4) line(g, [[b.x - 11, b.y - b.a * 20], [b.x + 10, b.y + b.a * 20]], 3.5, COLORS.hair);
            if (!inProfile) line(g, [[4 + shift, -3], [9 + shift, 13], [1 + shift, 16]], 1.8, COLORS.skinShadow);
            line(g, [[23 + shift, 13], [28 + shift, 10]], 1, COLORS.skinShadow);
            if (look.glasses) {
              g.strokeStyle = "#443939";
              g.lineWidth = 2.2;
              for (const cx of inProfile ? [nearX] : [farX, nearX]) {
                g.beginPath();
                g.ellipse(cx, -4, 14, 10, 0, 0, TAU5);
                g.stroke();
              }
              line(g, [[inProfile ? -8 : farX + 14, -6], [nearX - 14, -6]], 2, "#443939");
            }
            if (look.aged) for (const side of [-1, 1]) line(g, [[side * 27 + shift, 6], [side * 34 + shift, 8]], 1.1, COLORS.skinShadow);
            const phoneme = PHONEMES[options.phoneme];
            const talking = clamp2(options.talk || 0);
            const width = (phoneme?.width ?? e.width) * (inProfile ? 32 : 51);
            const open = phoneme?.open ?? Math.max(e.open, talking * 0.48);
            const my = 25, mx = inProfile ? 31 : shift * 0.65;
            if (open > 0.065) {
              g.beginPath();
              g.moveTo(mx - width, my);
              g.quadraticCurveTo(mx, my + e.curve * 25, mx + width, my - e.asym * 25);
              g.quadraticCurveTo(mx, my + open * 45, mx - width, my);
              g.closePath();
              g.fillStyle = "#523331";
              g.fill();
              if (open > 0.18) {
                g.save();
                g.clip();
                line(g, [[mx - width * 0.63, my + 2], [mx + width * 0.65, my + 1]], 3.5, COLORS.eye);
                ellipse(g, mx, my + open * 24, width * 0.4, open * 6, "#bb786a");
                g.restore();
              }
            } else {
              g.beginPath();
              g.moveTo(mx - width, my);
              g.quadraticCurveTo(mx, my + e.curve * 37, mx + width, my - e.asym * 22);
              g.strokeStyle = "#6d4738";
              g.lineWidth = 2;
              g.stroke();
            }
            if (e.blush) {
              g.globalAlpha = e.blush * 0.32;
              ellipse(g, -27, 16, 10, 5, "#da6b5a");
              ellipse(g, 28, 16, 10, 5, "#da6b5a");
              g.globalAlpha = 1;
            }
            if (e.tears) {
              for (const ex of [farX, nearX]) line(g, [[ex, 0], [ex, 22]], 3, "#8ec6d4");
            }
            if (e.sweat) {
              ellipse(g, -39, -1, 2.8, 6, "#a5d4df");
            }
            g.restore();
          }
          function draw(g, options = {}) {
            const t = options.time || 0;
            const p = options.pose || motion(options.action || "idle", t, options);
            const world = skeleton(p), sk = posed(p), back = Math.cos(p.yaw) < -0.25;
            let e = typeof options.emotion === "object" ? { ...baseEmotion, ...options.emotion } : emotion(options.emotion || "neutral");
            if (options.transition) e = blendEmotion(options.transition.from, options.transition.to, options.transition.progress);
            if (options.look) e = { ...e, lookX: options.look[0], lookY: options.look[1] };
            g.save();
            g.translate(options.x || 0, options.y || 0);
            g.scale((options.scale || 1) * (options.facing || 1) * (p.yaw < 0 ? -1 : 1) * (look.build || 1) * (look.height || 1), (options.scale || 1) * (look.height || 1) * (look.squash || 1));
            if (options.shadow !== false) ellipse(g, 0, 3, 91, 12, "rgba(35,43,43,.14)");
            trouser(g, sk.legL, COLORS.pantsShadow);
            shoe(g, sk.legL.c, Math.abs(Math.sin(p.yaw)) > 0.45 ? 1 : -1);
            trouser(g, sk.legR, COLORS.pants);
            shoe(g, sk.legR.c, 1);
            for (const leg of [sk.legL, sk.legR]) line(g, [[leg.b[0] - 13, leg.b[1] + 9], [leg.b[0] + 9, leg.b[1] + 5]], 1.5, COLORS.pantsShadow);
            shirtArm(g, sk.armL, p.gestureL, -1);
            line(g, [sk.head, [(sk.armL.a[0] + sk.armR.a[0]) / 2, (sk.armL.a[1] + sk.armR.a[1]) / 2]], 30, COLORS.skinShadow);
            torso(g, p, sk, back);
            if (!back && ["sit", "think", "standUp", "shrug", "recoil"].includes(p.action)) {
              const fore = sk.armL, long = look.cut === "jacket" || look.cut === "cardigan";
              line(g, [[lerp2(fore.b[0], fore.c[0], 0.3), lerp2(fore.b[1], fore.c[1], 0.3)], fore.c], long ? 26 : 17, long ? COLORS.tee : COLORS.skin);
              hand(g, fore.c, fore.b, p.gestureL, -1);
            }
            shirtArm(g, sk.armR, p.gestureR, 1);
            head(g, ...sk.head, p, e, options);
            if (options.debug) {
              for (const chain of [sk.armL, sk.armR, sk.legL, sk.legR]) {
                line(g, [chain.a, chain.b, chain.c], 2, "#dd3956");
                for (const joint of [chain.a, chain.b, chain.c]) ellipse(g, ...joint, 4, 4, "#dd3956");
              }
            }
            g.restore();
            return world;
          }
          return { createRig, look, draw, motion, skeleton, blendPose, emotion, blendEmotion, EMOTIONS, POSE_NAMES, PHONEMES, COLORS, ik };
        }
        root.Character19 = createRig();
        if (typeof module !== "undefined") module.exports = root.Character19;
      })(typeof window !== "undefined" ? window : globalThis);
    }
  });

  // ../../../../Documents/YouTube Content/_Studio Kit/growkaz/engine/char19.js
  var char19_exports = {};
  __export(char19_exports, {
    ACTIONS: () => ACTIONS,
    EMOTION_NAMES: () => EMOTION_NAMES,
    OUTFITS: () => OUTFITS,
    PEOPLE: () => PEOPLE,
    draw19: () => draw19,
    emotionName: () => emotionName,
    face19: () => face19,
    rigFor: () => rigFor
  });
  var import_rig = __toESM(require_rig());

  // ../../../../Documents/YouTube Content/_Studio Kit/growkaz/engine/cast19/cast.js
  window.Cast = /* @__PURE__ */ (() => {
    const outfits = {
      original: ["Navy tee", "tee", "#303950", "#383438", "#ddd0ae"],
      workwear: ["Canvas overalls", "overalls", "#ead0a3", "#48656a", "#bbc7af"],
      blazer: ["Plum blazer", "jacket", "#69465a", "#343642", "#eee2cf"],
      cardigan: ["Sage cardigan", "cardigan", "#637c67", "#483f3f", "#f2d5a9"],
      marine: ["Mariner stripes", "stripe", "#eee2c6", "#394758", "#354d68"],
      uniform: ["Driver polo", "polo", "#407a80", "#303c47", "#bdd4c6"]
    };
    const people = {
      lead: ["Main character", "original", {}],
      niko: ["Niko \xB7 young courier", "workwear", { skin: "#ae704e", shade: "#85523e", hair: "#291f20", hairStyle: "fade", faceWidth: 0.91, height: 1.05, build: 0.92 }],
      ines: ["Ines \xB7 young illustrator", "marine", { skin: "#e3a47a", shade: "#b9795a", hair: "#783f32", hairStyle: "bob", faceWidth: 0.94, faceHeight: 0.93, height: 0.93, stubble: false }],
      tess: ["Tess \xB7 young commuter", "blazer", { skin: "#8e573f", shade: "#714330", hair: "#30262d", hairStyle: "bun", glasses: true, faceHeight: 1.06, height: 1.04, build: 0.94, stubble: false }],
      omar: ["Omar \xB7 middle-aged driver", "uniform", { skin: "#bf8260", shade: "#935c46", hair: "#493c38", hairStyle: "crop", faceWidth: 1.13, faceHeight: 0.94, height: 1.01, build: 1.13 }],
      mara: ["Mara \xB7 middle-aged shopkeeper", "cardigan", { skin: "#edb993", shade: "#bf896f", hair: "#482f35", hairStyle: "wave", faceWidth: 1.05, height: 0.96, build: 1.12, stubble: false }],
      leon: ["Leon \xB7 older tailor", "blazer", { skin: "#965e48", shade: "#754938", hair: "#c0afa2", hairStyle: "fade", faceHeight: 1.08, height: 0.94, glasses: true, aged: true }],
      june: ["June \xB7 older gardener", "workwear", { skin: "#e3bd97", shade: "#b69779", hair: "#bbb9aa", hairStyle: "bun", faceWidth: 1.11, height: 0.88, build: 1.07, aged: true, stubble: false }],
      ivo: ["Ivo \xB7 middle-aged cook", "marine", { skin: "#e2af8d", shade: "#bb866c", hair: "#675142", hairStyle: "wave", faceHeight: 1.08, height: 1.07, build: 1.04 }],
      alma: ["Alma \xB7 older commuter", "cardigan", { skin: "#b77e59", shade: "#946244", hair: "#d4c2ad", hairStyle: "bob", glasses: true, faceWidth: 0.93, height: 0.92, aged: true, stubble: false }]
    };
    const cache = /* @__PURE__ */ new Map();
    function rig(person = "lead", outfit) {
      const [, usual, features] = people[person];
      outfit = outfit || usual;
      const key = person + "/" + outfit;
      if (!cache.has(key)) {
        const [, cut, tee, pants, accent] = outfits[outfit];
        const colors = { tee, pants, pantsShadow: pants };
        if (features.skin) Object.assign(colors, { skin: features.skin, skinShadow: features.shade, hair: features.hair, hairLight: features.aged ? "#e9d9c0" : "#ab7651" });
        cache.set(key, Character19.createRig({ ...features, cut, accent, colors }));
      }
      return cache.get(key);
    }
    function crowd(seed) {
      let state = seed >>> 0;
      const random = () => {
        state = Math.imul(state, 1664525) + 1013904223 >>> 0;
        return state / 4294967296;
      };
      const ids = Object.keys(people);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      return ids.map((id, i) => ({
        rig: rig(id, random() < 0.55 ? people[id][1] : Object.keys(outfits)[Math.floor(random() * 6)]),
        lane: Math.floor(i / 3),
        position: i % 3 * 465 + random() * 150,
        direction: Math.floor(i / 3) % 2 ? -1 : 1,
        phase: random() * 2,
        rate: 0.78 + random() * 0.4,
        action: random() < 0.22 ? "run" : "walk",
        emotion: ["focused", "caughtOut", "smugAside", "friendly", "teasing", "deadpan"][Math.floor(random() * 6)]
      }));
    }
    let lastSeed, actors;
    function rush(g, time, seed = 19) {
      if (lastSeed !== seed) {
        actors = crowd(seed);
        lastSeed = seed;
      }
      const rect = (x, y, w, h, c) => {
        g.fillStyle = c;
        g.fillRect(x, y, w, h);
      };
      const sky = g.createLinearGradient(0, 0, 0, 580);
      sky.addColorStop(0, "#99b8c2");
      sky.addColorStop(1, "#f5cd9e");
      rect(0, 0, 1200, 960, sky);
      for (let i = 0; i < 7; i++) {
        const x = i * 195 - 41, y = 110 + i % 3 * 32;
        rect(x, y, 188, 565 - y, ["#be8169", "#d8ac84", "#8da5a1"][i % 3]);
        rect(x - 3, y - 5, 194, 9, "#6d6760");
        for (let j = 0; j < 3; j++) {
          rect(x + 15 + j * 55, y + 32, 35, 70, "#5e7179");
          rect(x + 18 + j * 55, y + 36, 12, 55, "#a3b7b1");
        }
        rect(x + 10, 368, 168, 182, "#42545a");
        rect(x + 16, 379, 90, 144, "#91a6a3");
        rect(x + 117, 377, 51, 159, "#6c827e");
        for (let j = 0; j < 8; j++) rect(x + j * 23, 352, 23, 24, j % 2 ? "#dfc49a" : "#985f50");
      }
      rect(0, 550, 1200, 410, "#d2ba9f");
      for (let i = 0; i < 4; i++) rect(0, 598 + i * 92, 1200, 2, "#bea98e");
      for (const a of actors) {
        const scale = 0.31 + a.lane * 0.076, t = time * a.rate + a.phase, p = a.rig.motion(a.action, t, { yaw: Math.PI / 2 });
        const distance = p.travelX * scale * (a.rig.look.height || 1) * (a.rig.look.build || 1);
        const u = (a.position + distance) % 1500;
        a.rig.draw(g, { x: a.direction > 0 ? u - 150 : 1350 - u, y: 631 + a.lane * 92, scale, pose: p, time: t, emotion: a.emotion, facing: a.direction });
      }
    }
    return { people, outfits, rig, rush };
  })();

  // ../../../../Documents/YouTube Content/growkaz-stickman-studio/engine/styles.js
  var UI = { card: "rgba(18,28,48,.94)", cardLine: "rgba(150,180,230,.25)", text: "#9fb6d8", sub: "#6f84a6", accent: "#ff6f61", gold: "#ffd47e", cream: "#fff1dc", blueprint: "#8fb8e8", bpBg: "#0b1324", good: "#5fd39a" };
  var STYLES = {
    emerald: {
      name: "GrowKaz Emerald",
      desc: "GrowKaz signature look: deep forest-green shadows, warm gold key light, electric lime rim light, rich bloom.",
      ink: "#06110c",
      inkFar: "#1c3328",
      feature: "#f2ffe8",
      rimWidth: 4.5,
      ui: { ...UI, card: "rgba(8,30,22,.94)", cardLine: "rgba(140,255,170,.28)", text: "#a8e8c0", sub: "#6fa88a", accent: "#c6ff3d", gold: "#ffd45a", blueprint: "#7dffb0", bpBg: "#061a12", good: "#c6ff3d" },
      grade: { contrast: 1.08, sat: 1.15, lift: [0, 0.035, 0.02], gamma: [0.96, 1.06, 0.96], gain: [1.02, 1.1, 0.88], vignette: 0.6, grain: 0.05, bloom: 0.8 },
      moods: {
        dusk: { sky: ["#0c2a22", "#1f5a44", "#7ab05a", "#f2d36a"], key: "#ffd77a", rim: "#c6ff3d", wall: "#1e3a30", floor: "#152a22", dark: "#0a1812", practical: "#ffe28a", fog: "#5a8a6a" },
        golden: { sky: ["#1a4a38", "#8ab04a", "#f6d45a"], rim: "#d8ff6a", key: "#ffd36a" },
        night: { sky: ["#03100c", "#0a2a20", "#164a36"], rim: "#7dffb0", practical: "#ffd45a", wall: "#10261e" },
        interiorWarm: { rim: "#c6ff3d", wall: "#233a2e", practical: "#ffd45a" },
        void: { sky: ["#03100c", "#08201a"], rim: "#7dffb0" }
      }
    },
    cozy: {
      name: "Cozy Studio",
      desc: "The user's channel look (2026-11-21): near-natural colours, a gentle warm cast, soft contrast, light vignette and grain.",
      ink: "#1b1424",
      inkFar: "#3a3048",
      feature: "#fff4e6",
      rimWidth: 3,
      ui: { ...UI },
      grade: { contrast: 1.05, sat: 1.06, lift: [0.015, 0.01, 0], gamma: [0.98, 1, 1.03], gain: [1.05, 1, 0.94], vignette: 0.22, grain: 0.03, bloom: 0.45 },
      moods: {}
    },
    ember: {
      name: "Ember Forge",
      desc: "Charcoal-black world lit by fire: crimson shadows, molten copper rim light, hot orange glows, heavy contrast.",
      ink: "#0c0606",
      inkFar: "#2e1614",
      feature: "#fff0e0",
      rimWidth: 4,
      ui: { ...UI, card: "rgba(30,12,10,.94)", cardLine: "rgba(255,140,90,.3)", text: "#f0b49a", sub: "#a8705c", accent: "#ff3d2e", gold: "#ffa53d", blueprint: "#ff9a6a", bpBg: "#1a0806", good: "#ffc53d" },
      grade: { contrast: 1.18, sat: 1.2, lift: [0.05, 0, 0], gamma: [1.08, 0.94, 0.86], gain: [1.2, 0.95, 0.75], vignette: 0.75, grain: 0.065, bloom: 0.85 },
      moods: {
        dusk: { sky: ["#1a0606", "#5a140e", "#c8401e", "#ffa040"], key: "#ff9a4a", rim: "#ff7a2e", wall: "#3a1612", floor: "#2a100c", dark: "#140606", practical: "#ffb050", fog: "#8a3a26" },
        night: { sky: ["#0a0404", "#2a0a08", "#5a1a10"], rim: "#ff6a2e", practical: "#ffa53d", wall: "#241010" },
        golden: { sky: ["#4a1a10", "#d0602a", "#ffb860"], rim: "#ff8a3a" },
        interiorWarm: { rim: "#ff7a2e", wall: "#3a1a16" }
      }
    },
    arctic: {
      name: "Arctic Glass",
      desc: "Clean icy world: pale steel-teal shadows, crisp white key, bright cyan rim light, cool and sharp, almost no grain.",
      ink: "#08121a",
      inkFar: "#2a4050",
      feature: "#f4fdff",
      rimWidth: 4,
      ui: { ...UI, card: "rgba(10,30,44,.92)", cardLine: "rgba(160,240,255,.3)", text: "#bfefff", sub: "#7aaabf", accent: "#3de0ff", gold: "#e8fbff", blueprint: "#9af2ff", bpBg: "#071822", good: "#5fffd2" },
      grade: { contrast: 1.04, sat: 0.82, lift: [0.02, 0.05, 0.07], gamma: [0.94, 1.02, 1.08], gain: [0.92, 1.04, 1.12], vignette: 0.4, grain: 0.025, bloom: 0.65 },
      moods: {
        dusk: { sky: ["#123044", "#2e6a86", "#8ad0e0", "#e6f8ff"], key: "#eaf8ff", rim: "#7ff0ff", wall: "#2a4656", floor: "#1e3442", dark: "#0e1e28", practical: "#c8f6ff", fog: "#8ab8c8" },
        golden: { sky: ["#2a5a76", "#a0d8e8", "#f0fcff"], rim: "#a8f6ff", key: "#f4fcff" },
        night: { sky: ["#040e16", "#0c2636", "#18465a"], rim: "#5fe8ff", practical: "#e8fbff" },
        interiorWarm: { rim: "#9af2ff", wall: "#2e4a58", practical: "#e0faff" }
      }
    },
    sakura: {
      name: "Sakura Bloom",
      desc: "Dreamy rose-and-peach world: plum shadows, soft pink sky, warm peach key, glowing rose rim light, gentle haze.",
      ink: "#1a0c16",
      inkFar: "#4a2a40",
      feature: "#fff4f6",
      rimWidth: 5,
      ui: { ...UI, card: "rgba(50,20,40,.9)", cardLine: "rgba(255,170,210,.3)", text: "#ffc4dc", sub: "#c088a4", accent: "#ff5fa0", gold: "#ffd0a0", blueprint: "#ffb0d4", bpBg: "#220e1c", good: "#ffa0c8" },
      grade: { contrast: 0.95, sat: 1.05, lift: [0.07, 0.03, 0.06], gamma: [1.08, 1, 1.04], gain: [1.1, 0.96, 1.02], vignette: 0.35, grain: 0.05, bloom: 0.7 },
      moods: {
        dusk: { sky: ["#4a2050", "#b05a8a", "#f2a0b4", "#ffe0d0"], key: "#ffcfb0", rim: "#ffa0c8", wall: "#5a3048", floor: "#46243a", dark: "#2a1222", practical: "#ffd8c0", fog: "#d08aa8" },
        night: { sky: ["#1a0a24", "#3a1a48", "#6a3a70"], rim: "#ff9ad0", practical: "#ffc8a0" },
        golden: { sky: ["#8a4a7a", "#f2a0a0", "#ffe4c4"], rim: "#ffb4c8" },
        interiorWarm: { rim: "#ffa0c8", wall: "#5a3448" }
      }
    },
    retro: {
      name: "Retro Print",
      desc: "Vintage poster look: faded teal and mustard, sepia-warm highlights, low saturation, flat contrast, heavy print grain.",
      ink: "#1c1612",
      inkFar: "#4a4036",
      feature: "#fbf2dc",
      rimWidth: 5.5,
      ui: { ...UI, card: "rgba(36,40,36,.92)", cardLine: "rgba(230,200,140,.3)", text: "#e8d8b0", sub: "#a89878", accent: "#e8603a", gold: "#e8b83a", blueprint: "#8ac0b0", bpBg: "#1a2420", good: "#9ac06a" },
      grade: { contrast: 0.9, sat: 0.7, lift: [0.08, 0.07, 0.05], gamma: [1.06, 1.04, 0.96], gain: [1.06, 1, 0.86], vignette: 0.5, grain: 0.11, bloom: 0.35 },
      moods: {
        dusk: { sky: ["#2a4a48", "#5a8a80", "#e0a050", "#f2d8a0"], key: "#f2c880", rim: "#f2c070", wall: "#4a4038", floor: "#3a322c", dark: "#221c18", practical: "#f2d090", fog: "#a89070" },
        night: { sky: ["#14201e", "#24403c", "#3a5a54"], rim: "#e8c070", practical: "#e8603a" },
        golden: { sky: ["#4a7a70", "#e0a050", "#f6dca8"], rim: "#f6c87a" }
      }
    }
  };
  var STYLE_IDS = Object.keys(STYLES);

  // ../../../../Documents/YouTube Content/_Studio Kit/growkaz/engine/rig2d.js
  var P = (o) => o;
  var POSES = {
    stand: P({ head: [3, -208], sh: [0, -174], hip: [0, -100], eF: [9, -137], hF: [13, -101], eB: [-7, -136], hB: [-9, -100], kF: [6, -50], fF: [3, 0], kB: [-6, -50], fB: [-11, 0] }),
    relaxed: P({ head: [4, -207], sh: [1, -173], hip: [0, -100], eF: [12, -138], hF: [20, -106], eB: [-8, -137], hB: [-14, -104], kF: [8, -50], fF: [10, 0], kB: [-4, -50], fB: [-12, 0] }),
    talk: P({ head: [5, -208], sh: [1, -174], hip: [0, -100], eF: [22, -132], hF: [42, -146], eB: [-7, -136], hB: [-9, -100], kF: [6, -50], fF: [3, 0], kB: [-6, -50], fB: [-11, 0] }),
    explain: P({ head: [5, -208], sh: [1, -174], hip: [0, -100], eF: [24, -136], hF: [46, -156], eB: [16, -134], hB: [34, -148], kF: [6, -50], fF: [3, 0], kB: [-6, -50], fB: [-11, 0] }),
    point: P({ head: [5, -208], sh: [1, -174], hip: [0, -100], eF: [34, -170], hF: [68, -172], eB: [-7, -136], hB: [-9, -100], kF: [6, -50], fF: [6, 0], kB: [-6, -50], fB: [-12, 0] }),
    pointUp: P({ head: [4, -209], sh: [1, -174], hip: [0, -100], eF: [18, -206], hF: [22, -246], eB: [-7, -136], hB: [-9, -100], kF: [6, -50], fF: [3, 0], kB: [-6, -50], fB: [-11, 0] }),
    wave: P({ head: [4, -209], sh: [1, -174], hip: [0, -100], eF: [28, -196], hF: [36, -236], eB: [-7, -136], hB: [-9, -100], kF: [6, -50], fF: [3, 0], kB: [-6, -50], fB: [-11, 0] }),
    cheer: P({ head: [3, -212], sh: [0, -176], hip: [0, -100], eF: [22, -206], hF: [36, -246], eB: [-20, -206], hB: [-32, -246], kF: [10, -50], fF: [16, 0], kB: [-10, -50], fB: [-16, 0] }),
    handsOnHead: P({ head: [3, -208], sh: [0, -174], hip: [0, -100], eF: [32, -196], hF: [12, -230], eB: [-28, -196], hB: [-8, -232], kF: [6, -50], fF: [3, 0], kB: [-6, -50], fB: [-11, 0] }),
    crossArms: P({ head: [2, -208], sh: [0, -174], hip: [0, -100], eF: [16, -142], hF: [-8, -150], eB: [10, -144], hB: [14, -152], kF: [6, -50], fF: [6, 0], kB: [-6, -50], fB: [-12, 0] }),
    think: P({ head: [6, -206], sh: [1, -173], hip: [0, -100], eF: [24, -148], hF: [16, -192], eB: [16, -134], hB: [6, -140], kF: [6, -50], fF: [3, 0], kB: [-6, -50], fB: [-11, 0] }),
    shrug: P({ head: [3, -206], sh: [0, -172], hip: [0, -100], eF: [26, -156], hF: [40, -176], eB: [-24, -156], hB: [-38, -176], kF: [6, -50], fF: [3, 0], kB: [-6, -50], fB: [-11, 0] }),
    holdFront: P({ head: [5, -207], sh: [1, -173], hip: [0, -100], eF: [22, -140], hF: [36, -152], eB: [16, -142], hB: [30, -154], kF: [6, -50], fF: [3, 0], kB: [-6, -50], fB: [-11, 0] }),
    phone: P({ head: [6, -204], sh: [1, -172], hip: [0, -100], eF: [20, -138], hF: [28, -166], eB: [-7, -136], hB: [-9, -100], kF: [6, -50], fF: [3, 0], kB: [-6, -50], fB: [-11, 0] }),
    reach: P({ head: [8, -206], sh: [4, -172], hip: [0, -100], eF: [34, -186], hF: [62, -204], eB: [-6, -136], hB: [-10, -102], kF: [10, -50], fF: [12, 0], kB: [-6, -50], fB: [-18, 0] }),
    sad: P({ head: [12, -192], sh: [6, -166], hip: [0, -100], eF: [10, -132], hF: [12, -98], eB: [-2, -132], hB: [-2, -98], kF: [6, -50], fF: [3, 0], kB: [-6, -50], fB: [-11, 0] }),
    facepalm: P({ head: [8, -200], sh: [2, -170], hip: [0, -100], eF: [28, -160], hF: [26, -200], eB: [-7, -136], hB: [-9, -100], kF: [6, -50], fF: [3, 0], kB: [-6, -50], fB: [-11, 0] }),
    ready: P({ head: [12, -182], sh: [6, -148], hip: [0, -80], eF: [34, -132], hF: [56, -146], eB: [-26, -132], hB: [-46, -146], kF: [26, -44], fF: [22, 0], kB: [-24, -44], fB: [-24, 0] }),
    crouch: P({ head: [16, -150], sh: [8, -118], hip: [0, -58], eF: [28, -88], hF: [38, -60], eB: [18, -86], hB: [26, -58], kF: [34, -54], fF: [20, 0], kB: [20, -50], fB: [-8, 0] }),
    sit: P({ head: [4, -180], sh: [1, -146], hip: [0, -72], eF: [16, -110], hF: [38, -84], eB: [10, -110], hB: [30, -84], kF: [44, -74], fF: [46, 0], kB: [40, -72], fB: [38, 0] }),
    sitBack: P({ head: [-8, -176], sh: [-6, -144], hip: [0, -72], eF: [2, -108], hF: [26, -86], eB: [-14, -110], hB: [-24, -80], kF: [44, -78], fF: [54, -2], kB: [40, -76], fB: [44, 0] }),
    kneel: P({ head: [10, -168], sh: [5, -134], hip: [0, -62], eF: [24, -100], hF: [38, -76], eB: [-4, -100], hB: [-6, -66], kF: [36, -46], fF: [36, 0], kB: [-6, -4], fB: [-48, 0] }),
    lie: P({ head: [3, -208], sh: [0, -174], hip: [0, -100], eF: [14, -136], hF: [18, -100], eB: [-12, -138], hB: [-20, -104], kF: [4, -50], fF: [2, 0], kB: [-4, -50], fB: [-6, 0] }),
    // use with rot: ±Math.PI/2
    dive: P({ head: [4, -212], sh: [0, -176], hip: [0, -100], eF: [8, -218], hF: [12, -256], eB: [-6, -218], hB: [-4, -254], kF: [8, -52], fF: [10, -2], kB: [-6, -54], fB: [-14, -8] }),
    // with rot
    kick: P({ head: [-4, -206], sh: [-6, -172], hip: [0, -100], eF: [8, -140], hF: [24, -124], eB: [-24, -140], hB: [-42, -128], kF: [36, -78], fF: [66, -70], kB: [-4, -50], fB: [-8, 0] }),
    jump: P({ head: [4, -232], sh: [1, -198], hip: [0, -124], eF: [24, -226], hF: [32, -266], eB: [-18, -226], hB: [-26, -266], kF: [16, -82], fF: [6, -48], kB: [-12, -84], fB: [-22, -50] }),
    fall: P({ head: [-10, -196], sh: [-8, -164], hip: [0, -100], eF: [24, -196], hF: [44, -222], eB: [-34, -186], hB: [-58, -204], kF: [24, -58], fF: [44, -28], kB: [-10, -54], fB: [-6, -8] })
  };

  // ../../../../Documents/YouTube Content/_Studio Kit/growkaz/engine/newheads.js
  var INK = "#1d1418";
  var TAU = Math.PI * 2;
  var P2 = (g, d, fill, w = 2.4, col = INK) => {
    const p = new Path2D(d);
    if (fill) {
      g.fillStyle = fill;
      g.fill(p);
    }
    if (w) {
      g.lineWidth = w;
      g.strokeStyle = col;
      g.lineCap = "round";
      g.lineJoin = "round";
      g.stroke(p);
    }
  };
  var O = (g, x, y, rx, ry, fill, w = 0, col = INK) => {
    g.beginPath();
    g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU);
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (w) {
      g.lineWidth = w;
      g.strokeStyle = col;
      g.stroke();
    }
  };
  var clipFill = (g, d, fn) => {
    g.save();
    g.clip(new Path2D(d));
    fn();
    g.restore();
  };
  var blinkK = (c) => c.options.blink === true || c.options.autoBlink !== false && (c.options.time || 0) % 3.7 > 3.55 ? 0.1 : 1;
  var SH = "#e9b48f";
  function geo(c) {
    const pr = c.inProfile, s = pr ? 20 : c.shift * 0.8;
    return { pr, s, eyes: pr ? [null, 22] : [-17 + s, 18 + s] };
  }
  function skull(g, c, d) {
    P2(g, d, c.skin, 0);
    clipFill(g, d, () => {
      g.globalAlpha *= 0.55;
      P2(g, "M -70 -80 L -30 -80 Q -52 0 -22 44 L -10 70 L -70 70 Z", SH, 0);
      P2(g, "M -60 -60 L 60 -60 L 60 -27 Q 0 -17 -60 -29 Z", SH, 0);
    });
    P2(g, d, null, 2.6);
  }
  function ears(g, c, y = 4, x = 45) {
    for (const sd of c.inProfile ? [-1] : [-1, 1]) {
      const ex = c.inProfile ? -14 : sd * x;
      O(g, ex, y, 8.5, 11, c.skin, 2.4);
      P2(g, `M ${ex - 2 * sd} ${y - 4} q ${5 * sd} 3 ${1 * sd} 9`, null, 1.6, "#c98a6a");
    }
  }
  function eye(g, c, x, open, side, o = {}) {
    if (x === null) return;
    const e = c.e, w = o.w || 10.5, op = Math.max(0, Math.min(1.45, open)) * blinkK(c), y = o.y ?? -3, h = 8.2 * Math.max(op, 0.05);
    if (op < 0.2) {
      P2(g, `M ${x - w} ${y} Q ${x} ${e.curve > 0.15 ? y - 8 : y + 5} ${x + w} ${y}`, null, 3.2);
      return;
    }
    const tilt = (o.slant || 0) * side + (e.browL - e.browR) * 3 * -side, d = `M ${x - w} ${y - tilt * 0.5} Q ${x} ${y - h * 1.35} ${x + w} ${y + tilt * 0.5} Q ${x} ${y + h * 1.15} ${x - w} ${y - tilt * 0.5} Z`;
    P2(g, d, "#fffdf8", 0);
    clipFill(g, d, () => {
      const px = x + e.lookX * 4.4 + (o.lookX || 0), py = y + e.lookY * 3.4 + 0.5, r = op > 1.25 ? 3.6 : 5.6;
      O(g, px, py, r, r * 1.05, o.iris || "#5a3418");
      O(g, px, py, r * 0.55, r * 0.58, "#120a08");
      O(g, px + 1.7, py - 2, 1.5, 1.5, "#ffffff");
      const lid = Math.max(0, (o.lid ?? 0.24) - (open - 1) * 0.6);
      if (lid > 0) {
        const yl = y - h * 1.5 + h * (0.5 + lid * 1.6);
        g.fillStyle = c.skin;
        g.fillRect(x - w - 2, y - h * 1.5, w * 2 + 4, yl - (y - h * 1.5));
        P2(g, `M ${x - w - 1} ${yl - tilt * 0.5} L ${x + w + 1} ${yl + tilt * 0.5}`, null, 3.2);
      }
    });
    P2(g, d, null, 1.7);
    P2(g, `M ${x - w - 1} ${y - tilt * 0.5} Q ${x} ${y - h * 1.42} ${x + w + 1} ${y + tilt * 0.5}`, null, 3);
  }
  function brows(g, c, eyes, hair, o = {}) {
    const e = c.e, y0 = o.y ?? -18, th = o.th || 5.5;
    eyes.forEach((x, i) => {
      if (x === null) return;
      const side = i ? 1 : -1, ang = i ? e.browR : e.browL, up = i ? e.browYR : e.browYL, y = y0 + up * 48 + (i ? -(o.cock ?? 3.5) : 0), s = ang * 26;
      P2(g, `M ${x - 12.5} ${y - s * 0.5 + 1.5} Q ${x + side * 2} ${y - th * 0.9 - (i ? 2 : 0)} ${x + 12.5} ${y + s * 0.5} Q ${x + side * 2} ${y - th * 0.9 + th} ${x - 12.5} ${y - s * 0.5 + 1.5 + th * 0.55} Z`, hair, 1.4, hair);
    });
  }
  function mouth(g, c, mx, y, o = {}) {
    const e = c.e, w = c.inProfile ? 8 : 6 + e.width * 22, grumpy = e.curve < -0.05, as = grumpy ? e.asym : e.asym + (o.asym ?? 0.3), curve = e.curve + (grumpy ? 0 : 0.05);
    if (c.open > 0.06) {
      const h = Math.min(12, 3 + c.open * 20), d = `M ${mx - w} ${y - curve * 4} Q ${mx} ${y - 2} ${mx + w} ${y - curve * 4 - as * 10} Q ${mx + w * 0.7} ${y + h} ${mx} ${y + h} Q ${mx - w * 0.75} ${y + h} ${mx - w} ${y - curve * 4} Z`;
      P2(g, d, "#4a1c24", 0);
      clipFill(g, d, () => {
        g.fillStyle = "#fffdf6";
        g.fillRect(mx - 24, y - 16, 48, 17.5 - as * 5);
        if (h > 8) O(g, mx, y + h + 3.5, w * 0.5, 5.5, "#a04c52");
      });
      P2(g, d, null, 2.3);
    } else {
      P2(g, `M ${mx - w} ${y + as * 3} Q ${mx + 2} ${y + curve * 30 + 1} ${mx + w} ${y - as * 15}`, null, 2.9);
      if (as > 0.15) P2(g, `M ${mx + w - 1.5} ${y - as * 15 - 4} q 5.5 2 3.5 8`, null, 2.1);
      P2(g, `M ${mx - 6} ${y + 8 + curve * 8} q 6 2.4 12 -0.6`, null, 1.5, "#c98a6a");
    }
  }
  function glasses(g, c, eyes, o = {}) {
    const [a, b] = eyes, col = o.col || "#17131c", y = (o.y ?? -3) + (c.e.eyeL > 1.25 ? 4 : 0), kind = o.kind || "rect";
    for (const x of [a, b]) {
      if (x === null) continue;
      const d = kind === "round" ? `M ${x - 14} ${y} a 14 13 0 1 0 28 0 a 14 13 0 1 0 -28 0 Z` : `M ${x - 15} ${y - 9.5} Q ${x} ${y - 11} ${x + 15} ${y - 9.5} Q ${x + 15.5} ${y + 11} ${x + 7} ${y + 11.5} L ${x - 7} ${y + 11.5} Q ${x - 15.5} ${y + 11} ${x - 15} ${y - 9.5} Z`;
      g.save();
      g.globalAlpha *= 0.1;
      P2(g, d, "#bfe6ff", 0);
      g.restore();
      clipFill(g, d, () => {
        g.fillStyle = "rgba(255,255,255,.38)";
        g.beginPath();
        g.moveTo(x - 9, y - 15);
        g.lineTo(x - 4.5, y - 15);
        g.lineTo(x - 15, y + 3);
        g.lineTo(x - 19, y + 3);
        g.fill();
      });
      if (kind === "half") {
        P2(g, d, null, 1.7, "#5a4658");
        P2(g, `M ${x - 15.5} ${y + 1} Q ${x - 15.5} ${y - 10} ${x - 8} ${y - 10.5} L ${x + 8} ${y - 10.5} Q ${x + 15.5} ${y - 10} ${x + 15.5} ${y + 1}`, null, 3.6, col);
      } else P2(g, d, null, kind === "round" ? 2.4 : 2.7, col);
    }
    if (a !== null) {
      P2(g, `M ${a + 14.5} ${y - 4} Q ${(a + b) / 2} ${y - 9.5} ${b - 14.5} ${y - 4}`, null, 2.4, col);
      P2(g, `M ${a - 15} ${y - 5} L -45 ${y - 1}`, null, 2.4, col);
    }
    P2(g, `M ${b + 15} ${y - 5} L ${c.inProfile ? -12 : 45} ${y - 1}`, null, 2.4, col);
  }
  function extras(g, c, eyes) {
    const e = c.e;
    if (e.blush) {
      g.save();
      g.globalAlpha *= e.blush * 0.4;
      for (const x of eyes) if (x !== null) for (let i = 0; i < 3; i++) P2(g, `M ${x - 8 + i * 6} 17 l -3 6`, null, 1.8, "#d0503c");
      g.restore();
    }
    if (e.tears) {
      for (const x of eyes) if (x !== null) P2(g, `M ${x - 6} 12 q -5 11 -2 21 q 5 2 6 -1 q -2 -10 1 -19 Z`, "#9fdcf0", 1.3);
    }
    if (e.sweat) P2(g, "M -40 -18 q -8 12 0 16 q 8 -4 0 -16 Z", "#9fdcf0", 1.3);
  }
  var wrap = (draw, hairCol) => (g, c) => {
    g.save();
    if (c.back) {
      O(g, 0, -4, 49, 54, c.skin, 2.6);
      P2(g, "M -50 -10 C -56 -70 56 -70 50 -10 Q 46 30 26 36 L -26 36 Q -46 30 -50 -10 Z", hairCol, 2.6);
    } else draw(g, c);
    g.restore();
  };
  function closer(g, c) {
    const H = "#221a24", L = "#4a3a52", { s, pr, eyes } = geo(c);
    P2(g, "M -48 4 C -58 -50 -34 -66 0 -66 C 38 -66 54 -44 47 6 Z", H, 2.6);
    ears(g, c, 5, 44);
    const face = pr ? "M -30 -40 Q 8 -52 34 -30 L 40 -8 L 52 6 L 41 11 L 40 28 Q 34 50 14 54 L -6 50 Q -30 38 -34 10 Z" : "M -43 -26 C -42 -46 42 -46 43 -26 L 41 14 Q 36 34 18 49 Q 10 56 0 56 Q -10 56 -18 49 Q -36 34 -41 14 Z";
    skull(g, c, face);
    clipFill(g, face, () => {
      P2(g, `M ${s - 52} 15 Q ${s - 30} 34 ${s - 17} 27 Q ${s - 8} 20 ${s} 23 Q ${s + 8} 20 ${s + 17} 27 Q ${s + 30} 34 ${s + 52} 15 L ${s + 52} 70 L ${s - 52} 70 Z`, H, 0);
    });
    P2(g, face, null, 2.6);
    if (!pr) O(g, s + 1, 33, 15, 9.5, c.skin);
    brows(g, c, eyes, H, { y: -17, th: 6.5 });
    eye(g, c, eyes[0], c.e.eyeL, -1, { lid: 0.3, slant: -1.5 });
    eye(g, c, eyes[1], c.e.eyeR, 1, { lid: 0.18, slant: -1.5 });
    if (!pr) P2(g, `M ${s + 2} -4 L ${s + 8} 14 Q ${s + 2} 19 ${s - 4} 15`, null, 2, "#b9785c");
    mouth(g, c, pr ? 28 : s + 1, 31);
    extras(g, c, eyes);
    glasses(g, c, eyes, { kind: "rect" });
    P2(g, "M -45 -14 C -52 -38 -42 -52 -26 -55 C -38 -72 -4 -88 18 -76 C 40 -86 60 -62 46 -44 C 52 -36 48 -22 43 -14 C 42 -28 34 -36 22 -34 C 2 -30 -22 -30 -35 -37 C -42 -32 -43 -24 -45 -14 Z", H, 2.6);
    P2(g, "M -26 -55 C -10 -74 18 -76 34 -66 C 14 -68 -6 -60 -14 -46 C -12 -58 -18 -58 -26 -55 Z", L, 0);
    P2(g, "M -8 -40 C 8 -56 28 -58 42 -48 C 26 -48 10 -42 -8 -40 Z", L, 0);
  }
  function strategist(g, c) {
    const H = "#4a2a1c", L = "#a0603a", { s, pr, eyes } = geo(c);
    P2(g, "M -49 16 C -60 -44 -30 -68 6 -66 C 46 -66 58 -36 49 18 Q 42 6 40 -8 L -40 -8 Q -42 6 -49 16 Z", H, 2.6);
    ears(g, c, 6, 43);
    const face = pr ? "M -30 -40 Q 6 -54 33 -30 L 39 -6 L 53 8 L 40 13 L 36 30 Q 28 46 8 56 L -8 46 Q -30 34 -34 8 Z" : "M -42 -24 C -40 -48 40 -48 42 -24 L 38 12 Q 30 36 10 52 Q 0 60 -10 52 Q -30 36 -38 12 Z";
    skull(g, c, face);
    clipFill(g, face, () => {
      for (let i = -6; i <= 6; i++) for (let j = 0; j < 4; j++) {
        const x = s + i * 5 + j % 2 * 2.5, y = 38 + j * 5 - Math.abs(i) * 1.5;
        if (Math.hypot(x - s, y - 31) > 12) O(g, x, y, 0.9, 0.9, "rgba(90,52,34,.65)");
      }
    });
    brows(g, c, eyes, H, { y: -16.5, th: 4.5, cock: 5 });
    eye(g, c, eyes[0], c.e.eyeL, -1, { lid: 0.42, w: 11, slant: -2.5, iris: "#2f5a4a", lookX: 1.5 });
    eye(g, c, eyes[1], c.e.eyeR, 1, { lid: 0.28, w: 11, slant: -2.5, iris: "#2f5a4a", lookX: 1.5 });
    if (!pr) P2(g, `M ${s + 3} -2 Q ${s + 6} 8 ${s + 9} 14 L ${s} 16`, null, 2, "#b9785c");
    mouth(g, c, pr ? 27 : s + 2, 30, { asym: 0.4 });
    extras(g, c, eyes);
    glasses(g, c, eyes, { kind: "half", col: "#2a1a14" });
    P2(g, "M -46 -4 C -56 -48 -30 -66 -8 -62 C 4 -76 44 -70 52 -44 C 58 -28 52 -12 45 -4 C 44 -20 38 -30 30 -34 C 36 -24 32 -14 24 -10 C 28 -22 14 -34 -2 -36 C -22 -38 -34 -28 -38 -18 C -42 -14 -44 -8 -46 -4 Z", H, 2.6);
    P2(g, "M -34 -48 C -14 -64 14 -62 30 -50 C 10 -54 -10 -52 -22 -40 C -22 -48 -26 -50 -34 -48 Z", L, 0);
    P2(g, "M 16 -62 C 34 -62 46 -50 48 -38 C 40 -48 28 -52 16 -62 Z", L, 0);
  }
  function boss(g, c) {
    const H = "#17121a", L = "#3c3246", { s, pr, eyes } = geo(c);
    ears(g, c, 4, 47);
    const face = pr ? "M -32 -40 Q 6 -52 36 -32 L 42 -8 L 54 8 L 43 13 L 42 34 Q 38 50 18 50 L -12 46 Q -34 36 -36 8 Z" : "M -46 -26 C -44 -52 44 -52 46 -26 L 46 18 Q 44 36 30 46 Q 16 53 0 53 Q -16 53 -30 46 Q -44 36 -46 18 Z";
    skull(g, c, face);
    clipFill(g, face, () => {
      g.globalAlpha *= 0.35;
      g.fillStyle = H;
      g.fillRect(-60, -60, 22, 52);
      if (!pr) g.fillRect(38, -60, 22, 52);
    });
    P2(g, face, null, 2.6);
    brows(g, c, eyes, H, { y: -17, th: 7, cock: 3 });
    eye(g, c, eyes[0], c.e.eyeL, -1, { lid: 0.22, w: 9.5 });
    eye(g, c, eyes[1], c.e.eyeR, 1, { lid: 0.16, w: 9.5 });
    if (!pr) P2(g, `M ${s + 1} -3 q 2 10 7 14 q -4 6 -13 2`, null, 2.1, "#b9785c");
    const mx = pr ? 29 : s + 1;
    P2(g, `M ${mx} 20 C ${mx - 8} 17 ${mx - 17} 22 ${mx - 18} 29 C ${mx - 12} 24 ${mx - 6} 25 ${mx} 24.5 C ${mx + 6} 25 ${mx + 12} 23 ${mx + 19} 25 C ${mx + 16} 18 ${mx + 8} 17 ${mx} 20 Z`, H, 1.2, H);
    mouth(g, c, mx, 31, { asym: 0.32 });
    if (c.open <= 0.06) P2(g, `M ${mx - 11} 40 Q ${mx} 37 ${mx + 11} 40 Q ${mx + 8} 52 ${mx} 52.5 Q ${mx - 8} 52 ${mx - 11} 40 Z`, H, 1.4, H);
    else P2(g, `M ${mx - 9} 46 Q ${mx} 43.5 ${mx + 9} 46 Q ${mx + 5} 53 ${mx} 53 Q ${mx - 5} 53 ${mx - 9} 46 Z`, H, 1.4, H);
    extras(g, c, eyes);
    glasses(g, c, eyes, { kind: "round", col: "#d79a2c" });
    P2(g, "M -45 -24 L -49 -46 L -42 -50 L -44 -62 L -30 -64 L -26 -73 L -10 -70 L 0 -78 L 14 -71 L 28 -75 L 34 -64 L 48 -62 L 46 -50 L 52 -44 L 45 -24 Q 40 -38 28 -37 Q 0 -33 -28 -37 Q -40 -36 -45 -24 Z", H, 2.6);
    for (const [x, y] of [[-30, -52], [-12, -60], [6, -55], [22, -62], [34, -49], [-20, -45]]) P2(g, `M ${x} ${y} q 6 -8 13 -4`, null, 2.6, L);
  }
  var NEW_HEADS = { closer: wrap(closer, "#221a24"), strategist: wrap(strategist, "#4a2a1c"), boss: wrap(boss, "#17121a") };

  // ../../../../Documents/YouTube Content/_Studio Kit/growkaz/engine/coolfaces.js
  var INK2 = "#1d1418";
  var TAU2 = Math.PI * 2;
  var path = (g, d, fill, w = 2.6, col = INK2) => {
    const p = new Path2D(d);
    if (fill) {
      g.fillStyle = fill;
      g.fill(p);
    }
    if (w) {
      g.lineWidth = w;
      g.strokeStyle = col;
      g.lineCap = "round";
      g.lineJoin = "round";
      g.stroke(p);
    }
  };
  var oval = (g, x, y, rx, ry, fill, w = 2.4) => {
    g.beginPath();
    g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU2);
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (w) {
      g.lineWidth = w;
      g.strokeStyle = INK2;
      g.stroke();
    }
  };
  var blinkK2 = (c) => c.options.blink === true || c.options.autoBlink !== false && (c.options.time || 0) % 3.7 > 3.55 ? 0.1 : 1;
  var xs = (c) => c.inProfile ? [null, 24] : [-18 + c.shift, 19 + c.shift];
  var stubble = (g, c) => {
    for (let i = -5; i <= 5; i++) {
      const x = i * 3.8 + c.shift * 0.5, y = 42.5 - i * i * 0.13;
      path(g, `M ${x} ${y} l 1 -2.2`, null, 0.9, "#715548");
    }
  };
  function extras2(g, c) {
    const e = c.e, both = xs(c).filter((x) => x !== null);
    if (e.blush) {
      g.save();
      g.globalAlpha *= e.blush * 0.45;
      for (const x of both) for (let i = 0; i < 3; i++) path(g, `M ${x - 8 + i * 6} 19 l -3 7`, null, 2, "#d0503c");
      g.restore();
    }
    if (e.tears) for (const x of both) path(g, `M ${x - 6} 12 q -5 11 -2 22 q 5 2 6 -1 q -2 -11 1 -20 Z`, "#9fdcf0", 1.4);
    if (e.sweat) path(g, "M -40 -20 q -8 12 0 16 q 8 -4 0 -16 Z", "#9fdcf0", 1.4);
  }
  function eye2(g, c, x, open, side, o = {}) {
    if (x === null) return;
    const e = c.e, r = o.r || 12.5, k = blinkK2(c), op = Math.max(0, Math.min(1.35, open)) * k, h = 11 * Math.max(op, 0.05), cy = -3;
    if (op < 0.22) {
      path(g, `M ${x - r} ${cy + 1} Q ${x} ${e.curve > 0.15 ? cy - 8 : cy + 4} ${x + r} ${cy + 1}`, null, 3.2);
      return;
    }
    const lid = Math.max(0, Math.min(0.62, (o.lid ?? 0.34) - (open - 1) * 0.7)), tilt = (e.browL - e.browR) * 5 * -side, top = cy - h + h * 2 * lid;
    oval(g, x, cy, r, h, "#fffdf6", 0);
    g.save();
    g.beginPath();
    g.ellipse(x, cy, r, h, 0, 0, TAU2);
    g.clip();
    const px = x + (e.lookX + (o.lookX || 0)) * 5.5, py = cy + 1.5 + e.lookY * 4.5;
    oval(g, px, py, 5.2, Math.min(h * 0.75, 6), INK2, 0);
    oval(g, px + 1.8, py - 2.2, 1.7, 1.7, "#ffffff", 0);
    g.fillStyle = c.skin;
    g.beginPath();
    g.moveTo(x - r - 3, cy - h - 4);
    g.lineTo(x + r + 3, cy - h - 4);
    g.lineTo(x + r + 3, top + tilt);
    g.lineTo(x - r - 3, top - tilt);
    g.closePath();
    g.fill();
    g.restore();
    oval(g, x, cy, r, h, null, 2);
    path(g, `M ${x - r - 1.5} ${top - tilt} L ${x + r + 1.5} ${top + tilt}`, null, 3.8);
  }
  function brows2(g, c, lift = [0, -5], y0 = -16.5) {
    const e = c.e, [a, b] = xs(c);
    for (const [x, ang, up, extra, side] of [[a, e.browL, e.browYL, lift[0], -1], [b, e.browR, e.browYR, lift[1], 1]]) {
      if (x === null) continue;
      const y = y0 + up * 55 + extra, s = ang * 30;
      path(g, `M ${x - 13} ${y - s * 0.5 + 2} Q ${x + side * 2} ${y - 6 + (extra < -3 ? -3 : 0)} ${x + 13} ${y + s * 0.5 + 1}`, null, 6, c.hair);
    }
  }
  function mouth2(g, c, o = {}) {
    const e = c.e, mx = c.inProfile ? 31 : c.shift * 0.7 + 2, y = 28, w = c.inProfile ? 9 : 7 + e.width * 24, grumpy = e.curve < -0.05, as = grumpy ? e.asym : e.asym + (o.asym ?? 0.28), curve = e.curve + (grumpy ? 0 : 0.05);
    if (c.open > 0.06) {
      const h = Math.min(13, 3 + c.open * 21), d = `M ${mx - w} ${y - curve * 4} Q ${mx} ${y - 1} ${mx + w} ${y - curve * 4 - as * 11} Q ${mx + w * 0.7} ${y + h} ${mx} ${y + h} Q ${mx - w * 0.75} ${y + h} ${mx - w} ${y - curve * 4} Z`;
      path(g, d, "#4a1c24", 0);
      g.save();
      g.clip(new Path2D(d));
      g.fillStyle = "#fffdf6";
      g.fillRect(mx - 24, y - 16, 48, 18 - as * 5);
      if (h > 9) oval(g, mx, y + h + 3.5, w * 0.5, 5.5, "#a04c52", 0);
      g.restore();
      path(g, d, null, 2.4);
    } else {
      path(g, `M ${mx - w} ${y + 1 + as * 3} Q ${mx + 2} ${y + curve * 34 + 2} ${mx + w} ${y - as * 17}`, null, 3);
      if (as > 0.18) path(g, `M ${mx + w - 1} ${y - as * 17 - 4} q 5 2 4 8`, null, 2.2);
      if (o.tooth && !grumpy && curve > 0.08) path(g, `M ${mx - w * 0.5} ${y + curve * 15 + 1} Q ${mx + 2} ${y + curve * 17 + 8} ${mx + w - 3} ${y - as * 12} Q ${mx + 3} ${y + curve * 17 - 1} ${mx - w * 0.5} ${y + curve * 15 + 1} Z`, "#fffdf6", 2);
    }
  }
  var nose = (g, c) => {
    if (!c.inProfile) path(g, `M ${5 + c.shift} 1 q 7 10 -2 13`, null, 2, "#c98a6a");
  };
  function shades(g, c) {
    const [a, b] = xs(c);
    brows2(g, c, [0, -5], -17);
    eye2(g, c, a, c.e.eyeL, -1, { lid: 0.3, r: 11 });
    eye2(g, c, b, c.e.eyeR, 1, { lid: 0.24, r: 11 });
    nose(g, c);
    stubble(g, c);
    mouth2(g, c, { asym: 0.3 });
    extras2(g, c);
    const slide = c.e.eyeL > 1.25 ? 5 : 0, gy = 9 + slide;
    for (const x of [a, b]) if (x !== null) {
      const d = `M ${x - 15} ${gy - 5} Q ${x} ${gy - 8} ${x + 15} ${gy - 5} Q ${x + 14} ${gy + 11} ${x} ${gy + 12} Q ${x - 14} ${gy + 11} ${x - 15} ${gy - 5} Z`;
      g.save();
      g.globalAlpha *= 0.88;
      path(g, d, "#151226", 0);
      g.restore();
      g.save();
      g.clip(new Path2D(d));
      g.fillStyle = "rgba(120,230,255,.5)";
      g.beginPath();
      g.moveTo(x - 11, gy - 9);
      g.lineTo(x - 2, gy - 9);
      g.lineTo(x - 12, gy + 8);
      g.lineTo(x - 18, gy + 8);
      g.fill();
      g.restore();
      path(g, d, null, 3.4, "#e0a93a");
    }
    if (a !== null) path(g, `M ${a + 15} ${gy - 3} Q ${c.shift} ${gy - 9} ${b - 15} ${gy - 3}`, null, 3, "#e0a93a");
    path(g, `M ${b + 15} ${gy - 4} L ${b + 27} ${gy - 11}`, null, 3, "#e0a93a");
  }
  function smirk(g, c) {
    const [a, b] = xs(c);
    brows2(g, c, [1.5, -6], -16.5);
    eye2(g, c, a, c.e.eyeL, -1, { lid: 0.46, lookX: 0.25 });
    eye2(g, c, b, c.e.eyeR, 1, { lid: 0.3, lookX: 0.25 });
    nose(g, c);
    stubble(g, c);
    mouth2(g, c, { asym: 0.36 });
    extras2(g, c);
    if (a !== null) path(g, `M ${a - 5} ${-19.5 + c.e.browYL * 55} l 3 8`, null, 2.2, c.skin);
    const mx = c.inProfile ? 31 : c.shift * 0.7 + 2, bob = Math.sin((c.options.time || 0) * 3) * 1.5;
    path(g, `M ${mx + 12} 27 L ${mx + 33} ${19 + bob}`, null, 4.6, INK2);
    path(g, `M ${mx + 12} 27 L ${mx + 33} ${19 + bob}`, null, 2.2, "#e8c27a");
  }
  function wink(g, c) {
    const [a, b] = xs(c), e = c.e, playful = e.curve >= 0.1 && e.eyeL < 1.15;
    brows2(g, c, [2, -5], -16.5);
    if (playful && a !== null) path(g, `M ${a - 12} -4 Q ${a} 4 ${a + 12} -4`, null, 4);
    else eye2(g, c, a, e.eyeL, -1, { lid: 0.28 });
    eye2(g, c, b, e.eyeR, 1, { lid: 0.2 });
    nose(g, c);
    stubble(g, c);
    mouth2(g, c, { asym: 0.32, tooth: true });
    extras2(g, c);
    if (!c.inProfile) {
      oval(g, 45, 17, 3.4, 3.4, "#ffd23a", 1.4);
    }
  }
  function specs(g, c) {
    const [a, b] = xs(c), shock = c.e.eyeL > 1.25, gy = -3 + (shock ? 5 : 0);
    brows2(g, c, [0, -4.5], -18);
    eye2(g, c, a, c.e.eyeL, -1, { lid: 0.3, r: 10.5 });
    eye2(g, c, b, c.e.eyeR, 1, { lid: 0.2, r: 10.5 });
    nose(g, c);
    stubble(g, c);
    mouth2(g, c, { asym: 0.3 });
    extras2(g, c);
    for (const x of [a, b]) if (x !== null) {
      const d = `M ${x - 15.5} ${gy - 9} Q ${x} ${gy - 11.5} ${x + 15.5} ${gy - 9} Q ${x + 16.5} ${gy + 11.5} ${x + 8} ${gy + 12.5} L ${x - 8} ${gy + 12.5} Q ${x - 16.5} ${gy + 11.5} ${x - 15.5} ${gy - 9} Z`;
      g.save();
      g.globalAlpha *= 0.13;
      path(g, d, "#bfe6ff", 0);
      g.restore();
      g.save();
      g.clip(new Path2D(d));
      g.fillStyle = "rgba(255,255,255,.42)";
      g.beginPath();
      g.moveTo(x - 10, gy - 14);
      g.lineTo(x - 5, gy - 14);
      g.lineTo(x - 15, gy + 4);
      g.lineTo(x - 19, gy + 4);
      g.fill();
      g.restore();
      path(g, d, null, 2.6, "#16121c");
      path(g, `M ${x - 15} ${gy - 8.6} Q ${x} ${gy - 11.4} ${x + 15} ${gy - 8.6}`, null, 4.2, "#16121c");
    }
    if (a !== null) {
      path(g, `M ${a + 15.5} ${gy - 4} Q ${(a + b) / 2} ${gy - 10} ${b - 15.5} ${gy - 4}`, null, 2.6, "#16121c");
      path(g, `M ${a - 15.5} ${gy - 6} L ${a - 24} ${gy - 4}`, null, 2.6, "#16121c");
    }
    path(g, `M ${b + 15.5} ${gy - 6} L ${b + 26} ${gy - 3}`, null, 2.6, "#16121c");
  }
  var COOL_FACES = { specs, shades, smirk, wink };

  // ../../../../Documents/YouTube Content/_Studio Kit/growkaz/engine/memefaces.js
  var INK3 = "#1d1418";
  var TAU3 = Math.PI * 2;
  var oval2 = (g, x, y, rx, ry, fill, w = 2.6) => {
    g.beginPath();
    g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU3);
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (w) {
      g.lineWidth = w;
      g.strokeStyle = INK3;
      g.stroke();
    }
  };
  var path2 = (g, d, fill, w = 2.6, col = INK3) => {
    const p = new Path2D(d);
    if (fill) {
      g.fillStyle = fill;
      g.fill(p);
    }
    if (w) {
      g.lineWidth = w;
      g.strokeStyle = col;
      g.lineCap = "round";
      g.lineJoin = "round";
      g.stroke(p);
    }
  };
  var blinkK3 = (c) => c.options.blink === true || c.options.autoBlink !== false && (c.options.time || 0) % 3.7 > 3.55 ? 0.08 : 1;
  var xs2 = (c) => c.inProfile ? [null, 24] : [-18 + c.shift, 19 + c.shift];
  function extras3(g, c, y = 4) {
    const e = c.e, both = xs2(c).filter((x) => x !== null);
    if (e.blush) {
      g.save();
      g.globalAlpha *= e.blush * 0.5;
      for (const x of both) for (let i = 0; i < 3; i++) path2(g, `M ${x - 9 + i * 6} ${y + 17} l -3 7`, null, 2, "#d0503c");
      g.restore();
    }
    if (e.tears) for (const x of both) path2(g, `M ${x - 7} ${y + 8} q -6 12 -3 26 q 5 3 7 -1 q -2 -13 1 -24 Z`, "#9fdcf0", 1.6);
    if (e.sweat) path2(g, "M -40 -22 q -9 13 0 17 q 9 -4 0 -17 Z", "#9fdcf0", 1.6);
  }
  function mouthShape(g, x, y, w, open, curve, asym, teeth) {
    if (open > 0.06) {
      const h = Math.min(13, 3 + open * 21), ww = w * (open > 0.4 ? 0.82 : 0.9);
      const l = y - curve * 4, r = l - asym * 8;
      const d = `M ${x - ww} ${l} Q ${x} ${y - 2 + curve * 5} ${x + ww} ${r} C ${x + ww * 0.96} ${y + h * 0.7} ${x + ww * 0.55} ${y + h} ${x} ${y + h} C ${x - ww * 0.55} ${y + h} ${x - ww * 0.96} ${y + h * 0.7} ${x - ww} ${l} Z`;
      path2(g, d, "#4a1c24", 0);
      g.save();
      g.clip(new Path2D(d));
      if (teeth) teeth(h);
      if (h > 7) oval2(g, x, y + h + 0.5, ww * 0.5, Math.min(5, h * 0.4), "#e0747a", 0);
      g.restore();
      path2(g, d, null, 2.4);
    } else path2(g, `M ${x - w} ${y + asym * 4} Q ${x} ${y + curve * 40} ${x + w} ${y - asym * 18}`, null, 3);
  }
  function mooch(g, c) {
    const e = c.e, [a, b] = xs2(c), k = blinkK3(c);
    const eye4 = (x, r, open) => {
      if (x === null) return;
      const h = r * Math.min(1.35, open) * k;
      if (h < 2.4) {
        path2(g, `M ${x - r} -3 Q ${x} ${e.curve > 0.15 ? -11 : 2} ${x + r} -3`, null, 3.2);
        return;
      }
      oval2(g, x, -4, r, h, "#fffdf6");
      const cut = Math.max(0, 1 - open) * h * 1.2, py = -4 + e.lookY * h * 0.4 + cut * 0.3, px = x + e.lookX * r * 0.45;
      oval2(g, px, py, r * 0.34, Math.min(h * 0.6, r * 0.42), INK3, 0);
      oval2(g, px + 2, py - 3, 1.4, 1.4, "#fff", 0);
      if (cut > 0.5) {
        g.save();
        const p = new Path2D();
        p.ellipse(x, -4, r + 1, h + 1, 0, 0, TAU3);
        g.clip(p);
        g.fillStyle = c.skin;
        g.fillRect(x - r - 3, -4 - h - 3, 2 * r + 6, cut + 3);
        g.restore();
        path2(g, `M ${x - r} ${-4 - h + cut} L ${x + r} ${-4 - h + cut}`, null, 3);
      }
    };
    eye4(a, 11.5, e.eyeL);
    eye4(b, 14.5, e.eyeR);
    for (const [x, ang, lift] of [[a, e.browL, e.browYL], [b, e.browR, e.browYR]]) if (x !== null) path2(g, `M ${x - 13} ${-24 + lift * 55 - ang * 28} Q ${x} ${-30 + lift * 55} ${x + 13} ${-24 + lift * 55 + ang * 28}`, null, 6.5, c.hair);
    const mx = c.inProfile ? 30 : c.shift * 0.7, angry = e.browL - e.browR > 0.3, tip = Math.max(-1, Math.min(1, e.curve * 3.2)) * 11;
    mouthShape(g, mx, 30, c.inProfile ? 8 : 5 + e.width * 22, c.open, e.curve, e.asym, () => {
      g.fillStyle = "#fffdf6";
      g.fillRect(mx - 24, 22, 48, 10.5);
    });
    g.save();
    g.translate(mx, 17);
    g.scale(0.82, 0.8);
    g.translate(-mx, -17);
    for (const d of c.inProfile ? [1] : [-1, 1]) {
      const t = tip + (d > 0 ? e.asym * 14 : 0);
      path2(g, angry ? `M ${mx} 17 L ${mx + d * 8} 12 L ${mx + d * 13} 19 L ${mx + d * 20} 13 L ${mx + d * 25} 21 L ${mx + d * 34} 17 L ${mx + d * 22} 28 L ${mx + d * 12} 24 L ${mx} 24 Z` : `M ${mx} 17 C ${mx + d * 9} 9 ${mx + d * 20} 20 ${mx + d * 27} ${21 - t * 0.4} Q ${mx + d * 35} ${22 - t} ${mx + d * 34} ${12 - t} Q ${mx + d * 43} ${22 - t} ${mx + d * 31} ${29 - t * 0.5} C ${mx + d * 20} 32 ${mx + d * 8} 26 ${mx} 24 Z`, c.hair, 1.6);
    }
    g.restore();
    extras3(g, c);
  }
  function popbrow(g, c) {
    const e = c.e, [a, b] = xs2(c), k = blinkK3(c);
    const eye4 = (x, open, side) => {
      if (x === null) return;
      const r = 15.5, h = r * Math.max(0.12, Math.min(1.3, open)) * k;
      if (h < 3.5) {
        path2(g, `M ${x - r} 0 Q ${x} ${e.curve > 0.15 ? -13 : 3} ${x + r} 0`, null, 3.4);
        return;
      }
      const small = open > 1.2;
      oval2(g, x, -1, r, h, "#fff", 3);
      oval2(g, x + e.lookX * 7 + side * 1.5, -1 + e.lookY * h * 0.5, small ? 2.4 : 4.4, Math.min(h * 0.7, small ? 2.4 : 4.8), INK3, 0);
    };
    eye4(a, e.eyeL, 1);
    eye4(b, e.eyeR, -1);
    const nx = c.inProfile ? 40 : 2 + c.shift;
    path2(g, `M ${nx - 2} 9 q 11 6 -1 10`, null, 2.2, "#b9785c");
    const mx = c.inProfile ? 30 : c.shift * 0.7;
    mouthShape(g, mx, 28, c.inProfile ? 9 : 4 + e.width * 34, c.open * 1.2, e.curve, e.asym, () => {
      g.fillStyle = "#fff";
      g.fillRect(-40, 22, 80, 9);
    });
    extras3(g, c);
    for (const [x, ang, lift] of [[a, e.browL, e.browYL], [b, e.browR, e.browYR]]) {
      if (x === null) continue;
      const y = -30 + lift * 150, s = ang * 55;
      path2(g, `M ${x - 15} ${y - s * 0.45 + 3} Q ${x - 1} ${y - 12 - s * 0.1} ${x + 15} ${y + s * 0.45 + 1} Q ${x + 16} ${y + s * 0.45 + 8} ${x + 9} ${y + s * 0.45 + 6} Q ${x - 1} ${y - 2} ${x - 12} ${y - s * 0.45 + 9} Q ${x - 18} ${y - s * 0.45 + 9} ${x - 15} ${y - s * 0.45 + 3} Z`, c.hair, 2.8, "#fff4dc");
    }
  }
  function gaptooth(g, c) {
    const e = c.e, [a, b] = xs2(c), k = blinkK3(c);
    const eye4 = (x, open) => {
      if (x === null) return;
      const r = 15, o = Math.max(0, Math.min(1.4, open)) * k, lid = -8 + (1 - Math.min(1, o * 0.75)) * 14;
      if (o < 0.2) path2(g, `M ${x - r} 1 Q ${x} ${e.curve > 0.15 ? -8 : 5} ${x + r} 1`, null, 3.4);
      else {
        const d = `M ${x - r} ${lid} L ${x + r} ${lid} Q ${x + r - 1} 13 ${x} 13 Q ${x - r + 1} 13 ${x - r} ${lid} Z`;
        path2(g, d, "#fffdf6", 0);
        g.save();
        g.clip(new Path2D(d));
        const py = Math.max(lid + 4, 1 + e.lookY * 6);
        oval2(g, x + e.lookX * 7, py, 5.2, 5.6, INK3, 0);
        oval2(g, x + e.lookX * 7 + 2, py - 2, 1.6, 1.6, "#fff", 0);
        g.restore();
        path2(g, d, null, 2.8);
        path2(g, `M ${x - r - 2} ${lid} L ${x + r + 2} ${lid}`, null, 4.6);
      }
      path2(g, `M ${x - 11} 18 Q ${x} 23 ${x + 11} 18`, null, 1.8, "#b9785c");
    };
    eye4(a, e.eyeL);
    eye4(b, e.eyeR);
    const y = -14 + (e.browYL + e.browYR) / 2 * 60, v = (e.browL - e.browR) * 26, worry = e.browR > e.browL ? 7 : 0;
    if (c.inProfile) path2(g, `M 8 ${y - v * 0.5} L 40 ${y + 1}`, null, 7, c.hair);
    else path2(g, `M ${a - 17} ${y - v * 0.5 + worry * 0.5} Q ${a} ${y - 4} ${c.shift} ${y + v * 0.6 - worry} Q ${b} ${y - 4} ${b + 17} ${y - v * 0.5 + worry * 0.5}`, null, 7.5, c.hair);
    const mx = c.inProfile ? 31 : c.shift * 0.7, grin = c.open <= 0.06 && e.curve > 0.1;
    mouthShape(g, mx, 29, c.inProfile ? 10 : 8 + e.width * 28, grin ? 0.16 : c.open * 1.15, e.curve, e.asym, () => {
      g.fillStyle = "#fffdf6";
      g.fillRect(mx - 34, 18, 32, 19);
      g.fillRect(mx + 3, 18, 32, 19);
    });
    extras3(g, c);
  }
  var MEME_FACES = { mooch, popbrow, gaptooth };

  // ../../../../Documents/YouTube Content/_Studio Kit/growkaz/engine/heroheads.js
  var INK4 = "#1d1418";
  var TAU4 = Math.PI * 2;
  var GOLD = "#e8a92a";
  var P3 = (g, d, fill, w = 2.5, col = INK4) => {
    const p = new Path2D(d);
    if (fill) {
      g.fillStyle = fill;
      g.fill(p);
    }
    if (w) {
      g.lineWidth = w;
      g.strokeStyle = col;
      g.lineCap = "round";
      g.lineJoin = "round";
      g.stroke(p);
    }
  };
  var O2 = (g, x, y, rx, ry, fill, w = 0, col = INK4) => {
    g.beginPath();
    g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU4);
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (w) {
      g.lineWidth = w;
      g.strokeStyle = col;
      g.stroke();
    }
  };
  var clip = (g, d, fn) => {
    g.save();
    g.clip(new Path2D(d));
    fn();
    g.restore();
  };
  var blinkK4 = (c) => c.options.blink === true || c.options.autoBlink !== false && (c.options.time || 0) % 3.7 > 3.55 ? 0.08 : 1;
  var cl = (v, a, b) => Math.max(a, Math.min(b, v));
  var mix2 = (a, b, k) => {
    const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
    const A = p(a), B = p(b);
    return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join("");
  };
  var CHEEK = "#ef8f7a";
  var SKULL = "M 0 -62 C 36 -62 53 -34 53 -2 C 53 32 32 56 0 56 C -32 56 -53 32 -53 -2 C -53 -34 -36 -62 0 -62 Z";
  var SKULL_P = "M 4 -62 C 38 -62 54 -38 54 -6 C 54 22 46 44 26 54 Q 8 60 -10 54 C -40 44 -54 22 -54 -6 C -54 -38 -30 -62 4 -62 Z";
  var MOP = [[-50, -22, 14], [-48, -44, 16], [-34, -62, 17], [-14, -71, 18], [8, -73, 18], [28, -66, 17], [44, -50, 16], [51, -28, 13], [-30, -44, 13], [-8, -52, 14], [14, -52, 14], [32, -44, 13]];
  var CURLS = [[-48, -30, 13], [-40, -52, 15], [-20, -66, 16], [4, -70, 16], [26, -64, 15], [44, -48, 14], [50, -28, 12]];
  var puffs = (g, set, H) => {
    for (const [x, y, r] of set) O2(g, x, y, r + 1.6, r + 1.6, INK4);
    for (const [x, y, r] of set) O2(g, x, y, r, r, H);
  };
  function hairBack(g, o, H, pr) {
    const k = o.hair;
    if (o.hood) P3(g, pr ? "M -72 66 C -80 30 -70 6 -50 -4 C -30 -10 -10 10 0 40 L 0 66 Z" : "M -66 66 C -76 36 -66 14 -44 6 Q 0 20 44 6 C 66 14 76 36 66 66 Z", o.hood, 2.6);
    if (k === "mop" || k === "curls") puffs(g, k === "mop" ? MOP : CURLS, H);
    if (k === "bob") P3(g, pr ? "M -64 30 C -72 -44 -30 -80 8 -80 C 40 -80 58 -56 52 -30 L 20 -30 L -30 0 L -30 34 Q -46 44 -64 30 Z" : "M -62 34 C -72 -44 -40 -80 0 -80 C 40 -80 72 -44 62 34 Q 52 44 40 36 L 40 0 L -40 0 L -40 36 Q -52 44 -62 34 Z", H);
    if (k === "long") P3(g, pr ? "M -66 100 C -80 -44 -30 -84 8 -84 C 40 -84 60 -56 54 -30 L 20 -30 L -26 20 L -20 96 Q -44 112 -66 100 Z" : "M -66 100 C -80 -44 -42 -84 0 -84 C 42 -84 80 -44 66 100 Q 44 112 34 94 L 34 0 L -34 0 L -34 94 Q -44 112 -66 100 Z", H);
    if (k === "bun" || k === "messybun") {
      const bx = pr ? -24 : 0, by = k === "messybun" ? -88 : -82;
      O2(g, bx, by, 24, 21, H, 2.5);
      P3(g, `M ${bx - 13} ${by - 6} q 13 -9 26 0 M ${bx - 10} ${by + 4} q 10 -6 20 0`, null, 2, mix2(H, "#ffffff", 0.3));
      if (k === "messybun") P3(g, `M ${bx + 14} ${by - 14} q 14 -10 20 4 M ${bx - 16} ${by - 12} q -12 -10 -18 4`, null, 3, H);
    }
    if (k === "braidbun") {
      const bx = pr ? -24 : 0;
      for (const [x, y, r] of [[-20, -86, 13], [0, -96, 14], [20, -86, 13], [-10, -76, 11], [10, -76, 11]]) O2(g, bx + x, y, r, r, H, 2.4);
      for (const [x, y] of [[-20, -86], [0, -96], [20, -86]]) P3(g, `M ${bx + x - 7} ${y - 3} q 7 -6 14 0 M ${bx + x - 7} ${y + 4} q 7 -6 14 0`, null, 1.6, mix2(H, "#ffffff", 0.25));
      for (const sd of pr ? [-1] : [-1, 1]) {
        const x0 = pr ? -40 : sd * 50;
        for (let i = 0; i < 5; i++) O2(g, x0, 0 + i * 15, 8, 8.5, H, 2.2);
      }
    }
    if (k === "bald") for (const sd of pr ? [-1] : [-1, 1]) puffs(g, [[pr ? -46 : sd * 48, -6, 11], [pr ? -50 : sd * 50, 8, 9], [pr ? -40 : sd * 44, -20, 9]], H);
  }
  function hairFront(g, o, H, HL, pr) {
    const k = o.hair;
    if (o.beanie) {
      const d = pr ? "M 50 -26 C 56 -74 -16 -96 -50 -60 C -60 -46 -60 -32 -58 -20 Z" : "M -58 -22 C -62 -84 62 -84 58 -22 Z";
      P3(g, d, o.beanie);
      P3(g, pr ? "M -60 -30 L 54 -36 L 54 -20 L -60 -14 Z" : "M -60 -34 Q 0 -44 60 -34 L 60 -18 Q 0 -28 -60 -18 Z", mix2(o.beanie, "#000000", 0.18));
      for (let i = -4; i <= 4; i++) P3(g, `M ${i * 12} ${-38 + Math.abs(i)} l 0 14`, null, 1.4, mix2(o.beanie, "#ffffff", 0.15));
      return;
    }
    if (k === "mop" || k === "curls") {
      const fr = pr ? [[-30, -44, 13], [-8, -50, 13], [14, -48, 12], [30, -40, 10]] : k === "mop" ? [[-38, -36, 12], [-19, -43, 13], [1, -46, 13], [21, -43, 12.5], [38, -35, 11.5]] : [[-34, -40, 11], [-12, -46, 12], [10, -46, 12], [32, -40, 11]];
      puffs(g, fr, H);
      for (const [x, y, r] of [...(k === "mop" ? MOP : CURLS).slice(1, 7), ...fr]) P3(g, `M ${x - r * 0.45} ${y - r * 0.15} a ${r * 0.5} ${r * 0.5} 0 0 1 ${r * 0.75} -${r * 0.35}`, null, 2.2, HL);
      if (o.cowlick) {
        const d = "M 4 -88 C -6 -102 16 -112 22 -100 C 27 -90 14 -86 12 -94 C 11 -98 16 -99 17 -96";
        P3(g, d, null, 5.5);
        P3(g, d, null, 3, H);
      }
    }
    if (k === "tousled") {
      P3(g, pr ? "M 56 -22 C 60 -30 60 -40 54 -48 C 52 -74 30 -94 0 -98 C -30 -100 -56 -80 -60 -46 C -62 -24 -58 -8 -52 4 C -48 -24 -22 -44 14 -44 C 32 -44 46 -34 56 -22 Z" : "M -57 -4 C -63 -40 -56 -68 -36 -82 C -24 -98 0 -102 14 -96 C 32 -100 54 -88 57 -70 C 66 -56 64 -32 56 -12 C 53 -28 46 -38 36 -43 C 38 -35 36 -28 31 -24 C 25 -37 14 -44 1 -46 C 3 -38 -1 -31 -7 -27 C -11 -37 -19 -43 -29 -44 C -38 -40 -50 -26 -57 -4 Z", H);
      P3(g, pr ? "M -30 -80 C -10 -90 20 -86 38 -70 M -40 -58 C -24 -68 0 -70 20 -64" : "M -36 -70 C -20 -84 4 -88 24 -82 M 10 -64 C 24 -68 38 -62 46 -52 M -42 -50 C -32 -60 -18 -64 -6 -62", null, 2.6, HL);
      P3(g, pr ? "M -8 -98 C -4 -108 8 -112 16 -106" : "M -4 -100 C 0 -110 12 -113 20 -106 M 22 -98 C 28 -104 36 -104 40 -98", null, 4, H);
    }
    if (k === "crop" || k === "bun" || k === "messybun" || k === "braidbun") {
      const d = pr ? "M 50 -26 C 50 -64 10 -80 -24 -74 C -48 -68 -58 -40 -56 -8 C -46 -32 -20 -44 10 -44 C 28 -44 42 -36 50 -26 Z" : "M -53 -14 C -57 -58 -32 -76 0 -76 C 32 -76 57 -58 53 -14 C 44 -36 24 -46 0 -46 C -24 -46 -44 -36 -53 -14 Z";
      P3(g, d, H);
      P3(g, "M -28 -62 q 10 -6 20 -4 M 8 -66 q 12 -2 20 4", null, 2.2, HL);
      if (k === "messybun" && !pr) P3(g, "M -46 -20 q -6 20 2 34 M 46 -20 q 6 20 -2 34", null, 3, H);
    }
    if (k === "sidepart") {
      const d = pr ? "M 52 -28 C 54 -70 0 -86 -30 -74 C -52 -64 -60 -36 -56 -10 C -44 -36 -16 -50 20 -48 C 36 -46 46 -38 52 -28 Z" : "M -55 -10 C -60 -66 -14 -84 26 -76 C 52 -70 60 -44 55 -16 C 50 -34 40 -44 22 -46 C 10 -42 -6 -58 -20 -54 C -38 -48 -50 -34 -55 -10 Z";
      P3(g, d, H);
      P3(g, pr ? "M -30 -64 C -10 -74 20 -72 40 -58" : "M -22 -60 C -12 -70 10 -74 30 -66 M -34 -50 C -26 -56 -18 -58 -12 -56", null, 2.4, HL);
    }
    if (k === "fade") {
      const d = pr ? "M 48 -30 C 46 -64 0 -78 -30 -70 C -48 -62 -56 -44 -54 -20 C -40 -44 10 -50 48 -30 Z" : "M -52 -22 C -54 -62 -28 -74 0 -74 C 28 -74 54 -62 52 -22 C 38 -46 -38 -46 -52 -22 Z";
      P3(g, d, H);
      for (let i = 0; i < 7; i++) P3(g, `M ${-24 + i * 8} ${-64 + Math.abs(i - 3) * 1.5} q 2 -4 4 0`, null, 1.8, HL);
    }
    if (k === "pixie") {
      const d = pr ? "M 56 -20 L 48 -36 C 40 -70 -10 -86 -40 -68 C -56 -56 -58 -34 -52 -4 L -40 -24 L -30 -12 L -20 -40 C 0 -48 30 -40 56 -20 Z" : "M -56 -6 C -62 -60 -20 -84 16 -80 C 50 -76 62 -50 56 -16 L 44 -30 L 30 -18 L 26 -40 C 10 -30 -14 -24 -30 -28 L -38 -14 L -44 -30 Z";
      P3(g, d, H);
      P3(g, "M -30 -60 C -10 -72 20 -72 40 -58", null, 2.4, HL);
    }
    if (k === "bob" || k === "long") {
      const d = pr ? "M 50 -24 C 50 -66 0 -84 -28 -74 C -50 -64 -56 -40 -52 -10 C -40 -38 -10 -50 18 -46 C 34 -44 44 -36 50 -24 Z" : "M -54 -8 C -58 -62 -22 -80 0 -80 C 32 -80 58 -60 54 -8 C 48 -34 36 -46 16 -48 C 8 -36 -4 -40 -10 -48 C -28 -44 -46 -30 -54 -8 Z";
      P3(g, d, H);
      P3(g, "M -30 -62 C -14 -74 16 -74 34 -60", null, 2.4, HL);
    }
    if (k === "bald") {
      P3(g, "M -20 -50 q 12 -6 24 -2", null, 2.6, "rgba(255,255,255,.55)");
    }
  }
  function eye3(g, c, o, x, open, side, pr) {
    if (x === null) return;
    const e = c.e, k = blinkK4(c), r = o.eyeR || 14, rx = pr ? r * 0.72 : r, op = cl(open, 0, 1.5) * k, h = r * 1.1 * Math.min(1.3, op), y = -6;
    if (h < 2.6) {
      P3(g, `M ${x - rx} ${y + 1} Q ${x} ${e.curve > 0.15 ? y - 9 : y + 6} ${x + rx} ${y + 1}`, null, 3.6);
      return;
    }
    const d = `M ${x - rx} ${y} a ${rx} ${h} 0 1 0 ${2 * rx} 0 a ${rx} ${h} 0 1 0 ${-2 * rx} 0 Z`;
    P3(g, d, "#fffdf7", 0);
    clip(g, d, () => {
      const i2 = o.iris2 || 1.42, px = x + (pr ? 2.5 : e.lookX * rx * 0.36), py = y + e.lookY * h * 0.3 + 1.5, pr2 = (op > 1.25 ? 4.6 : 6.4) * i2;
      O2(g, px, py, pr2 * (pr ? 0.8 : 1), pr2 * 1.05, o.iris || "#3a2316");
      O2(g, px, py + 0.5, pr2 * 0.55 * (pr ? 0.8 : 1), pr2 * 0.6, "#0d0806");
      O2(g, px + pr2 * 0.32, py - pr2 * 0.42, pr2 * 0.3, pr2 * 0.3, "#fff");
      O2(g, px - pr2 * 0.34, py + pr2 * 0.4, pr2 * 0.13, pr2 * 0.13, "#fff");
      const lid = Math.max(0, 1 - open) * h * 1.25;
      if (lid > 0.5) {
        g.fillStyle = c.skin;
        g.fillRect(x - rx - 2, y - h - 2, 2 * rx + 4, lid + 2);
        P3(g, `M ${x - rx - 1} ${y - h + lid} L ${x + rx + 1} ${y - h + lid}`, null, 3.4);
      }
      if (e.lowerLid) {
        const yl = y + h - e.lowerLid * h * 0.8;
        g.fillStyle = c.skin;
        g.fillRect(x - rx - 2, yl, 2 * rx + 4, h + 4);
        P3(g, `M ${x - rx} ${yl} Q ${x} ${yl - 3} ${x + rx} ${yl}`, null, 2);
      }
    });
    P3(g, d, null, 2);
    P3(g, `M ${x - rx - 1} ${y - 1} Q ${x - rx + 1} ${y - h - 2.5} ${x} ${y - h - 1.5} Q ${x + rx - 1} ${y - h - 2.5} ${x + rx + 1} ${y - 1}`, null, 3.6);
    if (o.lashes) for (const i of [0, 1]) P3(g, `M ${x + side * (rx - 1 - i * 3)} ${y - h * (0.75 + i * 0.2)} l ${side * 6} ${-5 + i}`, null, 2.6);
    if (o.aged) P3(g, `M ${x - rx * 0.7} ${y + h + 4} Q ${x} ${y + h + 7} ${x + rx * 0.7} ${y + h + 4}`, null, 1.4, "#b07a5e");
  }
  function brows3(g, c, eyes, H, th = 1) {
    const e = c.e;
    eyes.forEach((x, i) => {
      if (x === null) return;
      const side = i ? 1 : -1, ang = i ? e.browR : e.browL, up = i ? e.browYR : e.browYL, y = -30 + up * 52, s = ang * 26, w = c.inProfile ? 10 : 13;
      P3(g, `M ${x - w * side} ${y + s * 0.5 * side + 2} Q ${x} ${y - 6} ${x + w * side} ${y - s * 0.5 * side - 1} L ${x + (w - 1) * side} ${y - s * 0.5 * side + 4 * th} Q ${x} ${y - 6 + 6 * th} ${x - w * side} ${y + s * 0.5 * side + 2 + 4 * th} Z`, H, 1.6, H);
    });
  }
  function mouth3(g, c, mx, y, pr) {
    const e = c.e, w = pr ? 9 : 7 + e.width * 22, open = c.open, smile = e.curve > 0.12;
    if (open > 0.06 || e.curve > 0.27) {
      const op = Math.max(open, e.curve > 0.27 ? 0.32 : 0), hh = Math.min(16, 3 + op * 24), l = y - e.curve * 6, r = l - e.asym * 8, x0 = pr ? mx - 4 : mx - w;
      const d = `M ${x0} ${l} Q ${mx} ${y - 1 + e.curve * 4} ${mx + w} ${r} C ${mx + w * 0.95} ${y + hh * 0.75} ${mx + w * 0.5} ${y + hh} ${mx} ${y + hh} C ${mx - w * 0.5} ${y + hh} ${x0} ${y + hh * 0.75} ${x0} ${l} Z`;
      P3(g, d, "#5a1f28", 0);
      clip(g, d, () => {
        g.fillStyle = "#fffdf6";
        g.fillRect(mx - 28, y - 12, 56, 11 + (smile ? 1 : 0));
        if (hh > 7) O2(g, mx, y + hh + 1, w * 0.55, Math.min(6.5, hh * 0.42), "#e86f78");
      });
      P3(g, d, null, 2.4);
      if (smile && !pr) for (const sd of [-1, 1]) P3(g, `M ${mx + sd * (w + 2)} ${y - 6 - (sd > 0 ? e.asym * 8 : 0)} q ${sd * 3} 3 ${sd * 1} 7`, null, 1.8);
    } else {
      P3(g, pr ? `M ${mx - 2} ${y + 1} Q ${mx + 4} ${y + e.curve * 30} ${mx + w} ${y - e.asym * 10 - e.curve * 6}` : `M ${mx - w} ${y + e.asym * 4} Q ${mx} ${y + e.curve * 40} ${mx + w} ${y - e.asym * 18}`, null, 3.1);
      if (smile && !pr) for (const sd of [-1, 1]) P3(g, `M ${mx + sd * (w + 1)} ${y - 3 - (sd > 0 ? e.asym * 18 : 0)} q ${sd * 3} 3 ${sd * 1} 7`, null, 2);
    }
  }
  function moustache(g, c, mx, H, HL, kind) {
    const e = c.e, angry = Math.abs(e.browL - e.browR) > 0.3 && e.curve < 0.05, tip = cl(e.curve * 3.4, -1, 1) * 11, y = 21;
    const k = c.inProfile ? 0.5 : 0.86;
    g.save();
    g.translate(mx, y);
    g.scale(k, 0.86);
    g.translate(-mx, -y);
    for (const d of c.inProfile ? [1] : [-1, 1]) {
      const t = tip + (d > 0 ? e.asym * 14 : 0);
      const shape = kind === "plain" ? `M ${mx} ${y} C ${mx + d * 12} ${y - 6} ${mx + d * 26} ${y + 1} ${mx + d * 28} ${y + 11 - t * 0.3} C ${mx + d * 18} ${y + 12} ${mx + d * 8} ${y + 9} ${mx} ${y + 8} Z` : angry ? `M ${mx} ${y} L ${mx + d * 8} ${y - 5} L ${mx + d * 14} ${y + 2} L ${mx + d * 21} ${y - 4} L ${mx + d * 27} ${y + 4} L ${mx + d * 35} ${y} L ${mx + d * 23} ${y + 11} L ${mx + d * 12} ${y + 7} L ${mx} ${y + 7} Z` : `M ${mx} ${y} C ${mx + d * 9} ${y - 8} ${mx + d * 20} ${y + 3} ${mx + d * 27} ${y + 4 - t * 0.4} Q ${mx + d * 36} ${y + 5 - t} ${mx + d * 35} ${y - 6 - t} Q ${mx + d * 46} ${y + 4 - t} ${mx + d * 32} ${y + 12 - t * 0.5} C ${mx + d * 20} ${y + 15} ${mx + d * 8} ${y + 9} ${mx} ${y + 7} Z`;
      P3(g, shape, H, 1.8);
      P3(g, `M ${mx + d * 6} ${y + 2} q ${d * 8} -3 ${d * 16} 2`, null, 1.6, HL);
    }
    g.restore();
  }
  function beard(g, c, o, mx, H) {
    if (o.beard === "goatee") P3(g, c.inProfile ? `M ${mx - 4} 50 Q ${mx + 6} 68 ${mx + 14} 48 Q ${mx + 4} 54 ${mx - 4} 50 Z` : `M ${mx - 11} 50 Q ${mx} 70 ${mx + 11} 50 Q ${mx} 56 ${mx - 11} 50 Z`, H, 1.8);
    if (o.beard === "full") P3(g, c.inProfile ? "M -26 30 Q -20 62 14 62 Q 40 60 46 40 Q 30 50 10 48 Q -10 44 -26 30 Z" : "M -44 20 Q -40 64 0 66 Q 40 64 44 20 Q 34 46 16 48 Q 0 56 -16 48 Q -34 46 -44 20 Z", H, 2);
  }
  function glasses2(g, c, eyes, pr) {
    const y = -6 + (c.e.eyeL > 1.25 ? 3 : 0), col = "#1d1418";
    for (const x of eyes) if (x !== null) {
      const rx = pr ? 12 : 18, ry = 16.5;
      g.save();
      g.globalAlpha *= 0.12;
      O2(g, x, y, rx, ry, "#bfe6ff");
      g.restore();
      O2(g, x, y, rx, ry, null, 3.4, col);
      P3(g, `M ${x - rx * 0.5} ${y - 10} q 4 -3 8 -2`, null, 2, "rgba(255,255,255,.7)");
    }
    if (!pr) {
      P3(g, `M ${eyes[0] + 18} ${y - 3} Q ${(eyes[0] + eyes[1]) / 2} ${y - 8} ${eyes[1] - 18} ${y - 3}`, null, 2.8, col);
      P3(g, `M ${eyes[0] - 18} ${y - 3} L -53 ${y - 6}`, null, 2.8, col);
      P3(g, `M ${eyes[1] + 18} ${y - 3} L 53 ${y - 6}`, null, 2.8, col);
    } else P3(g, `M ${eyes[1] - 12} ${y - 3} L -10 ${y - 2}`, null, 2.8, col);
  }
  function cheeks(g, c, o, eyes, pr) {
    const e = c.e;
    for (const x of eyes) if (x !== null) {
      const cx = pr ? x - 4 : x + (x < 0 ? -6 : 6);
      g.save();
      g.globalAlpha *= 0.3 + (e.blush || 0) * 0.45;
      O2(g, cx, 14, pr ? 8 : 10, 6, CHEEK);
      g.restore();
      if (o.freckles) for (const [dx, dy] of [[-4, 11], [1, 14], [5, 10]]) O2(g, cx + dx, dy, 1.15, 1.15, "#b0663f");
    }
    if (e.tears) {
      for (const x of eyes) if (x !== null) P3(g, `M ${x - 7} 5 q -6 12 -3 25 q 5 3 7 -1 q -2 -12 1 -23 Z`, "#9fdcf0", 1.4);
    }
    if (e.sweat) P3(g, pr ? "M -20 -30 q -9 13 0 17 q 9 -4 0 -17 Z" : "M -44 -26 q -9 13 0 17 q 9 -4 0 -17 Z", "#9fdcf0", 1.5);
  }
  function ears2(g, c, o) {
    for (const sd of c.inProfile ? [0] : [-1, 1]) {
      const ex = c.inProfile ? -10 : sd * 52, s2 = sd || -1;
      O2(g, ex, 4, 9, 12, c.skin, 2.4);
      P3(g, `M ${ex - 2 * s2} -1 q ${5 * s2} 4 ${1 * s2} 10`, null, 1.7, "#c98a6a");
      if (o.earrings) O2(g, ex, 22, 5.5, 6.5, null, 2.6, GOLD);
    }
  }
  function scarf(g, c, col, pr) {
    P3(g, pr ? "M -40 44 Q 0 66 40 46 L 42 62 Q 0 84 -42 60 Z" : "M -48 44 Q 0 70 48 44 L 50 62 Q 0 88 -50 62 Z", col, 2.4);
    if (!pr) P3(g, "M 18 66 L 30 66 L 34 98 L 20 100 Z", col, 2.2);
    P3(g, pr ? "M -30 52 q 30 14 60 0" : "M -36 54 q 36 16 72 0", null, 1.6, mix2(col, "#000000", 0.25));
  }
  function toonHead(o = {}) {
    const H = o.hairCol || "#2b1b1c", HL = mix2(H, "#ffffff", o.aged ? 0.45 : 0.28);
    return (g, c) => {
      const shade2 = mix2(c.skin, "#7a3a2a", 0.18), pr = c.inProfile;
      g.save();
      if (c.back) {
        hairBack(g, o, H, false);
        O2(g, 0, -4, 52, 58, c.skin, 2.5);
        if (o.beanie) P3(g, "M -58 -16 C -62 -84 62 -84 58 -16 Z", o.beanie, 2.5);
        else if (o.hair !== "bald") P3(g, "M -55 -2 C -60 -80 60 -80 55 -2 C 50 24 -50 24 -55 -2 Z", H, 2.4);
        if (o.scarf) scarf(g, c, o.scarf, false);
        if (o.hood) P3(g, "M -46 30 C -50 60 50 60 46 30 C 40 70 -40 70 -46 30 Z", o.hood, 2.4);
        return g.restore();
      }
      const s = pr ? 0 : c.shift * 0.8, eyes = pr ? [null, 28] : [-20 + s, 21 + s], mx = pr ? 38 : s * 0.75;
      g.save();
      if (!pr) g.translate(c.shift * 0.35, 0);
      hairBack(g, o, H, pr);
      g.restore();
      const SK = pr ? SKULL_P : SKULL;
      if (!pr) ears2(g, c, o);
      P3(g, SK, c.skin, 0);
      clip(g, SK, () => {
        g.globalAlpha *= 0.45;
        P3(g, pr ? "M -80 -80 L -30 -80 Q -54 0 -40 50 L -30 80 L -80 80 Z" : "M -80 -80 L -36 -80 Q -60 0 -26 50 L -14 80 L -80 80 Z", shade2, 0);
      });
      P3(g, SK, null, 2.7);
      if (pr) {
        ears2(g, c, o);
        P3(g, "M 50 -2 Q 66 8 52 18", c.skin, 2.5);
        P3(g, "M 53 0 L 53 16", null, 3, c.skin);
      }
      if (o.stubble) {
        g.save();
        g.globalAlpha *= 0.22;
        P3(g, pr ? "M -20 34 Q 10 66 46 34 Q 40 56 10 58 Q -10 54 -20 34 Z" : "M -34 30 Q 0 66 34 30 Q 30 52 0 56 Q -30 52 -34 30 Z", mix2(H, c.skin, 0.2), 0);
        g.restore();
      }
      cheeks(g, c, o, eyes, pr);
      eye3(g, c, o, eyes[0], c.e.eyeL, -1, pr);
      eye3(g, c, o, eyes[1], c.e.eyeR, 1, pr);
      const nose2 = mix2(c.skin, "#c86a4a", 0.22), ns = o.nose || 0.8;
      if (!pr) {
        O2(g, mx, 12, 7.5 * ns, 6 * ns, nose2, 2.2 * Math.sqrt(ns));
        O2(g, mx - 2, 10, 2.2 * ns, 1.6 * ns, "rgba(255,255,255,.55)");
      }
      if (o.aged && !pr) for (const sd of [-1, 1]) P3(g, `M ${mx + sd * 24} 22 q ${sd * 4} 8 ${sd * 1} 16`, null, 1.5, "#b07a5e");
      beard(g, c, o, mx, H);
      mouth3(g, c, mx, o.moustache ? 40 : o.mouthY || 33, pr);
      if (o.moustache) moustache(g, c, pr ? mx + 2 : mx, H, HL, o.moustache);
      if (o.glasses) glasses2(g, c, eyes, pr);
      g.save();
      if (!pr) g.translate(c.shift * 0.35, 0);
      hairFront(g, o, H, HL, pr);
      g.restore();
      brows3(g, c, eyes, H, o.browTh || 1);
      if (o.scarf) scarf(g, c, o.scarf, pr);
      g.restore();
    };
  }
  var young = toonHead({ hair: "tousled", hairCol: "#2a1d1c", browTh: 0.8, nose: 0.7, mouthY: 31 });
  var mooch2 = toonHead({ hair: "mop", hairCol: "#2b1b1c", cowlick: true, moustache: "curl", freckles: true });
  var HERO_HEADS = { mooch2, young };

  // ../../../../Documents/YouTube Content/_Studio Kit/growkaz/engine/char19.js
  var R = window.Character19;
  var Cast = window.Cast;
  Object.assign(Cast.people, {
    mom: ["Mom", "cardigan", { skin: "#edb993", shade: "#bf896f", hair: "#4a2a1c", hairStyle: "bob", stubble: false, faceWidth: 0.98, faceHeight: 0.98, height: 0.95, build: 0.98 }],
    sam: ["Sam \xB7 best friend", "workwear", { skin: "#ae704e", shade: "#85523e", hair: "#1f1718", hairStyle: "curls", stubble: false, faceWidth: 0.95, height: 1.03, build: 0.98 }],
    dad: ["Dad", "cardigan", { skin: "#eebd98", shade: "#c4906f", hair: "#b9b2ad", hairStyle: "crop", glasses: true, aged: true, faceWidth: 1.06, build: 1.08 }],
    youngdad: ["Dad \xB7 younger", "uniform", { skin: "#eebd98", shade: "#c4906f", hair: "#4a3020", hairStyle: "crop", glasses: true, faceWidth: 1.04, build: 1.04 }],
    mia: ["Mia \xB7 little sister", "blazer", { skin: "#f2c09a", shade: "#c9936f", hair: "#33201f", hairStyle: "bun", stubble: false, faceWidth: 0.99, faceHeight: 0.94, height: 0.88, build: 0.9 }],
    kid: ["Young lead", "marine", { skin: "#ffdab9", shade: "#deaa88", hair: "#302326", hairStyle: "curls", stubble: false, faceWidth: 1.05, height: 0.9, build: 0.9 }]
  });
  for (const [k, face] of Object.entries(MEME_FACES)) Cast.people["lead_" + k] = ["Main character, " + k, "original", { face }];
  Cast.outfits.rebel = ["Black jacket", "jacket", "#3a3747", "#2b2f3d", "#f2b530"];
  for (const [k, face] of Object.entries(COOL_FACES)) Cast.people["om_" + k] = ["Ordinary Mind, " + k, "rebel", { face }];
  Cast.outfits.thinkle = ["Teal bomber", "jacket", "#2f8f8a", "#33384a", "#f2b33a"];
  Cast.outfits.fresh = ["Coral hoodie", "jacket", "#e2583e", "#34548a", "#f6f1e6"];
  Cast.people.lead_v2 = ["Main character v3 (young)", "fresh", { head: HERO_HEADS.young, toon: { hair: "tousled", browTh: 0.8, nose: 0.7, mouthY: 31 }, skin: "#f7d2b4", shade: "#d9a585", hair: "#22191e", height: 0.97, build: 0.94, headScale: 1.2, squash: 0.76 }];
  Cast.people.lead_mooch2 = ["Main character, Mooch 2.0", "thinkle", { head: HERO_HEADS.mooch2, height: 1, build: 1.02, squash: 0.78 }];
  Object.assign(Cast.outfits, {
    overshirt: ["Sand overshirt", "jacket", "#e2c99a", "#6f7f5a", "#2f6f74"],
    vest: ["Utility vest", "jacket", "#4f5f4a", "#7d8058", "#efe6cf"],
    tealtee: ["Teal tee", "tee", "#2f8285", "#2e3240", "#2f8285"]
  });
  var BODY = { headScale: 1.2, squash: 0.76 };
  var V2 = {
    kid: [{ hair: "mop", freckles: true }],
    mom: [{ hair: "long", lashes: true, earrings: true }],
    dad: [{ hair: "sidepart", glasses: true, aged: true, moustache: "plain" }],
    sam: [{ hair: "curls" }, "overshirt"],
    mia: [{ hair: "messybun", lashes: true, earrings: true }],
    youngdad: [{ hair: "sidepart", glasses: true, moustache: "plain" }],
    niko: [{ hair: "fade" }, "vest"],
    ines: [{ hair: "long", glasses: true, lashes: true, earrings: true }],
    tess: [{ hair: "braidbun", glasses: true, lashes: true, earrings: true }],
    omar: [{ beanie: "#2c2a30", moustache: "plain", beard: "goatee" }, "tealtee"],
    mara: [{ hair: "pixie", lashes: true, earrings: true }],
    leon: [{ hair: "bald", glasses: true, aged: true, beard: "full", moustache: "plain" }],
    june: [{ hair: "bun", lashes: true, aged: true, scarf: "#e8b13a" }],
    ivo: [{ hair: "sidepart", moustache: "plain", beard: "goatee" }],
    alma: [{ hair: "bob", glasses: true, aged: true, lashes: true, earrings: true, scarf: "#8f9a5c" }]
  };
  for (const [id, [o, outfit]] of Object.entries(V2)) {
    const [name, usual, f] = Cast.people[id];
    Cast.people[id + "_v2"] = [name + " (v2)", outfit || usual, { ...f, ...BODY, toon: o, head: toonHead({ ...o, hairCol: f.hair }) }];
  }
  for (const [k, head] of Object.entries(NEW_HEADS)) Cast.people["om_" + k] = ["Ordinary Mind, " + k, "rebel", { head }];
  var ACTIONS = [...R.POSE_NAMES, "conceal"];
  var EMOTION_NAMES = Object.keys(R.EMOTIONS);
  var PEOPLE = Cast.people;
  var OUTFITS = Cast.outfits;
  var hexMix = (a, b, k) => {
    const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
    const A = p(a), B = p(b);
    return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join("");
  };
  var rigFor = (cast) => {
    const [person, outfit] = cast?.c19 || ["lead_mooch", "original"];
    const gk = Math.round((cast?.grey || 0) * 8) / 8, f = Cast.people[person]?.[2];
    if (gk > 0 && f?.toon) {
      const id = person + "@grey" + gk;
      if (!Cast.people[id]) {
        const hair = hexMix(f.hair, "#d2d2d6", gk);
        Cast.people[id] = [Cast.people[person][0], Cast.people[person][1], { ...f, hair, head: toonHead({ ...f.toon, hairCol: hair, aged: f.toon.aged || gk >= 0.75 }) }];
      }
      return Cast.rig(id, outfit);
    }
    return Cast.rig(person, outfit);
  };
  var FIT = 0.365;
  var FACE_R = 88;
  var HEAD_Y = 636;
  var EXPR = { smile: "friendly", smug: "smugAside", fake: "nervous", awkward: "embarrassed", cry: "crying" };
  var emotionName = (e) => R.EMOTIONS[EXPR[e] || e] ? EXPR[e] || e : "neutral";
  var LEGACY = {
    stand: "idle",
    relaxed: "idle",
    ready: "idle",
    talk: "talk",
    explain: "explain",
    point: "point",
    pointUp: "pointUp",
    wave: "wave",
    cheer: "celebrate",
    handsOnHead: "facepalm",
    crossArms: "crossArms",
    think: "think",
    shrug: "shrug",
    holdFront: "carry",
    phone: "phone",
    reach: "reach",
    sad: "idle",
    facepalm: "facepalm",
    crouch: "crouch",
    sit: "sit",
    sitBack: "sit",
    kneel: "kneel",
    jump: "jump",
    fall: "recoil",
    kick: "push",
    dive: "reach",
    lie: "idle"
  };
  var KEYS = ["head", "hip", "hF", "hB", "eF", "eB", "fF", "fB", "kF", "kB"];
  var dist = (a, b) => KEYS.reduce((n, k) => n + (a[k] && b[k] ? Math.hypot(a[k][0] - b[k][0], a[k][1] - b[k][1]) : 0), 0);
  var STILL = { jump: 0.9, pickUp: 1.1, bow: 1.2, standUp: 1, clap: 0.25 };
  var timed = (rig, action, t, yaw) => rig.motion(action, t, yaw === void 0 ? {} : { yaw });
  var viewYaw = (action) => ["walk", "run", "sneak", "tiptoe", "sadWalk", "climb"].includes(action) ? 1.45 : action === "sit" || action === "standUp" ? 0.95 : 0.45;
  function fromLegacy(rig, p, t, yaw) {
    if (p._from) {
      const A = fromLegacy(rig, p._from, t, yaw), B = fromLegacy(rig, p._to, t, yaw);
      return { pose: rig.blendPose(A.pose, B.pose, p._k), name: p._k < 0.5 ? A.name : B.name };
    }
    if (p._walk !== void 0) {
      const act = p._run ? "run" : "walk";
      return { pose: timed(rig, act, Math.max(0, p._walk / (Math.PI * 2 * (p._run ? 1.65 : 0.95)) + 4), yaw ?? viewYaw(act)), name: act };
    }
    const ranked = Object.keys(LEGACY).filter((n) => POSES[n]).map((n) => [dist(p, POSES[n]), n]).sort((a, b) => a[0] - b[0]);
    const [d1, n1] = ranked[0];
    const other = ranked.find(([, n]) => LEGACY[n] !== LEGACY[n1]);
    const make = (n) => {
      const a = LEGACY[n];
      const m = timed(rig, a, STILL[a] ?? t, yaw ?? viewYaw(a));
      if (n === "sad") {
        m.headTilt = 0.14;
        m.lean = 0.07;
      }
      return m;
    };
    let pose = make(n1);
    if (other && d1 > 14) {
      const k = d1 / (d1 + other[0]);
      if (k > 0.12) pose = rig.blendPose(pose, make(other[1]), k);
    }
    return { pose, name: n1 };
  }
  function sequence(rig, keys, t, yaw, blend = 0.55) {
    let i = 0;
    while (i + 1 < keys.length && t >= keys[i + 1][0]) i++;
    const [at, name] = keys[i], make = (n, since) => timed(rig, n, Math.max(0, since), yaw ?? viewYaw(n));
    const cur = make(name, STILL[name] ?? t - at + (i ? 0 : 0.6));
    if (i === 0 || t - at >= blend) return { pose: cur, name };
    const prev = keys[i - 1];
    return { pose: rig.blendPose(make(prev[1], STILL[prev[1]] ?? t - prev[0]), cur, (t - at) / blend), name };
  }
  function draw19(g, o) {
    const cast = o.cast, rig = rigFor(cast), s = (o.s ?? 1) * FIT, f = o.facing ?? 1, t = o.t ?? o.pose?._t ?? 0.8;
    let pose, name = o.action;
    if (o.actions) ({ pose, name } = sequence(rig, o.actions, t, o.yaw));
    else if (o.action) pose = timed(rig, o.action, t, o.yaw ?? viewYaw(o.action));
    else if (o.pose && o.pose.footL) pose = o.pose;
    else ({ pose, name } = fromLegacy(rig, o.pose || POSES.stand, t, o.yaw));
    const lie = name === "lie";
    const faded = o.alpha != null && o.alpha < 1;
    let emotion = emotionName(o.expr || "neutral");
    if (faded) emotion = { ...rig.emotion(emotion), blush: 0 };
    g.save();
    if (o.alpha != null) g.globalAlpha *= o.alpha;
    if (lie) {
      g.translate(o.x, o.y);
      g.rotate(-Math.PI / 2 * f);
      g.translate(-o.x, -o.y);
    }
    const opts = { x: o.x, y: o.y, scale: s, pose, facing: f, time: t, emotion, talk: o.talk, phoneme: o.phoneme, shadow: o.shadow !== false };
    if (o.look) opts.look = [o.look[0] * (f < 0 ? -1 : 1), o.look[1]];
    if (o.blink !== void 0) {
      opts.blink = !!o.blink;
      opts.autoBlink = false;
    }
    const world = rig.draw(g, opts);
    if (o.prop === "phone" && world?.armR) {
      const [hx, hy] = world.armR.c, k = s * (rig.look.height || 1);
      g.fillStyle = "#1b1d26";
      g.beginPath();
      g.roundRect(o.x + hx * k * f * 0.9 - 24 * k, o.y + hy * k - 62 * k, 48 * k, 86 * k, 10 * k);
      g.fill();
    }
    g.restore();
    return world;
  }
  function face19(g, cx, cy, r, o = {}) {
    const rig = rigFor(o.cast), s = r / FACE_R, h = rig.look.height || 1;
    const pose = rig.motion("idle", 0, { yaw: o.yaw ?? 0.12 });
    g.save();
    g.translate(cx, cy);
    if (o.tilt) g.rotate(o.tilt);
    if (o.clip) {
      g.beginPath();
      g.rect(-r * 3, -r * 3, r * 6, r * 4.9);
      g.clip();
    }
    const opts = { x: 0, y: (HEAD_Y - 6) * s * h * (rig.look.squash || 1), scale: s, pose, time: o.t ?? 0, emotion: emotionName(o.expr || "neutral"), talk: o.talk, phoneme: o.phoneme, shadow: false };
    if (o.look) opts.look = o.look;
    if (o.blink !== void 0) {
      opts.blink = !!o.blink;
      opts.autoBlink = false;
    }
    rig.draw(g, opts);
    g.restore();
  }

  // <stdin>
  window.C19 = char19_exports;
})();
