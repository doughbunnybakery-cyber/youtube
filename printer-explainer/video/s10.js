// Scene 10 — The new sign. The sign turns around: both prices, same size, plus what ink needs depend on.
// The $42 is enlarged, then shrunk (temptation), then returned to normal ("Do not."). Music cuts for the final line;
// picture and audio end together on "forty-nine" (hard cut, no end card).
SCENES[10] = function (K, s, CA, P) {
  const { T, Te, A, beat } = s, S = s.start, U = UI(K, s, P);
  U.set(120, 90, 1680, 820);
  const sg = P.sign({ w: 720, big: [[0, "$49"]], second: [[0, .45]], flip: T("you turn the sign"),
    second2: [[0, 1], [T("fortytwo dollars for"), 1.25], [T("and how the model") + .6, 1], [T("a little smaller"), .55], [T("do not"), 1]] });
  U.node(sg, 600, 150, S, { kind: "fade", dur: .3 });
  K.sfx(T("you turn the sign"), "whoosh", -18);
  beat(S, "the shop set; the sign (front: $49 big, $42 tiny)");
  beat(T("you turn the sign"), "YOU turns the sign around: the back shows both prices at the same size", "PRINTER $49 · REPLACEMENT INK $42");
  beat(T("fortytwo dollars for"), "the $42 is enlarged as it is read");
  beat(T("it also says"), "the note: ink needs depend on what you print, how you use it, how the model handles maintenance");
  const you = CA.you({ ex: [[0, "confident"], [T("that is the part"), "quietly_pleased"], [T("you are tempted"), "calculating"], [T("do not"), "frozen_smile"], [T("thank you to"), "quietly_pleased"]],
    pose: [[0, "side"], [T("you turn the sign"), "point"], [T("you turn the sign") + 1.2, "side"], [T("you reach"), "point"], [T("do not") + .2, "side"]] });
  U.node(you, 180, 430, S, { kind: "fade" });
  const cu = CA.customer({ ex: [[0, "squint"], [T("it looks like a price"), "neutral"], [T("they are holding"), "pleased"]] });
  U.node(cu, 1420, 430, S, { kind: "fade" });
  U.chip("LESS LIKE A SALE", 1380, 250, T("it looks much less"), { beat: "chips: less like a sale / like a price", until: T("that is the part") });
  U.chip("LIKE A PRICE", 1380, 320, T("it looks like a price"), { style: "background:#67E8BB", until: T("that is the part") });
  U.chip("ENOUGH INFORMATION TO DECIDE", 600, 760, T("enough information"), { style: "background:#67E8BB", beat: "chip: enough information to decide", until: T("you are tempted") });
  beat(T("that is the part"), "YOU quietly pleased");
  beat(T("the customer is no longer"), "the customer holds the receipt like a receipt (new line: Ink use: varies)", "Ink use: varies");
  beat(T("they are holding"), "the customer, pleased"); beat(T("you are tempted"), "YOU, calculating, eyes the sign"); beat(T("a little smaller"), "temptation: the $42 shrinks");
  beat(T("you reach"), "YOU reaches for the sign");
  beat(T("do not"), "“Do not.”: the $42 returns to normal size");
  beat(T("thank you to"), "music drops out; slow push on the sign; hard cut on “forty-nine”");
  s.shots([[S, 960, 540, 1], [T("the customer is no longer") - .2, 1040, 540, 1.06], [T("you are tempted") - .2, 960, 540, 1], [T("thank you to") - .1, 1000, 450, 1.07]]);
};
