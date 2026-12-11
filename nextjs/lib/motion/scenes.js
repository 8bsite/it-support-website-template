// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:inventory
  motionKit.scene("inventory", () => {
    const section = document.getElementById("inventory"), items = section.querySelectorAll(".inv-item");
    motionKit.measure(() => {
      const shift = motionKit.box(section).y - motionKit.box(section.parentElement.firstElementChild).y;
      items.forEach(item => item.toggleAttribute("data-inventory-moves", motionKit.box(item).y - shift >= innerHeight));
    });
  });

  // scene-script:offices
  motionKit.scene("offices", () => {
    const section = document.getElementById("offices");
    const stage = section.querySelector(".off-stage"), grid = section.querySelector(".off-grid"), frame = grid.querySelector(".off-frame");
    const wide = matchMedia("(min-width: 761px)");
    motionKit.measure(() => {
      const sw = stage.clientWidth, sh = stage.clientHeight, fw = frame.offsetWidth, fh = frame.offsetHeight;
      const cx = fw / 2 - grid.offsetLeft, cy = fh / 2 - grid.offsetTop;
      const scale = wide.matches ? Math.max(sw / fw, sh / fh) * 1.04 : 1.7;
      const x = sw / 2 - grid.offsetLeft - scale * cx;
      const y = wide.matches ? sh / 2 - grid.offsetTop - scale * cy : cy * (1 - scale);
      motionKit.set(grid, { "--offices-x": x + "px", "--offices-y": y + "px", "--offices-scale": scale });
    });
  });

  // scene-script:security
  motionKit.scene("security", () => {
    const section = document.getElementById("security");
    const panel = section.querySelector(".sec-panel"), items = [...section.querySelector(".sec-list").children];
    motionKit.measure(() => {
      motionKit.set(panel, { "--security-cut-from": Math.round(panel.offsetWidth * .34) + "px" });
      items.forEach(item => motionKit.set(item, { "--security-y": items[0].offsetTop - item.offsetTop + "px" }));
    });
  });

  // scene-script:team
  motionKit.scene("team", () => {
    const wide = matchMedia("(min-width: 981px)");
    document.querySelectorAll("#team .person").forEach(person => {
      motionKit.track(person.querySelector(".person-text"), "top 60%", "bottom 60%", p => person.classList.toggle("is-active", wide.matches && p > .003 && p < .997));
    });
  });
}
