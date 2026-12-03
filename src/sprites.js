(function (global) {
  "use strict";

  const root = (global.AlgoTower = global.AlgoTower || {});

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  /**
   * Draws an expressive animated Boy or Girl protagonist.
   * mode: "idle" | "celebrate" | "walk" | "portrait"
   */
  function drawCharacter(ctx, opts) {
    const {
      x,
      y,
      gender = "boy",
      dir = "down",
      walkPhase = 0,
      isMoving = false,
      time = 0,
      scale = 1,
      celebrateProgress = 0,
      mode = "walk"
    } = opts;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    const isBoy = gender === "boy";
    const primary = isBoy ? "#06b6d4" : "#8b5cf6";
    const primaryDark = isBoy ? "#0e7490" : "#6d28d9";
    const accent = isBoy ? "#67e8f9" : "#ddd6fe";
    const skin = isBoy ? "#f5cba7" : "#fbd3b6";
    const hair = isBoy ? "#1e293b" : "#4a2c2a";
    const pants = isBoy ? "#1e293b" : "#312e81";
    const shoes = "#0f172a";

    const celActive = celebrateProgress > 0;
    const celBounce = celActive ? Math.abs(Math.sin(celebrateProgress * Math.PI * 3)) * 14 : 0;
    const idleBob = mode === "celebrate" || !isMoving ? Math.sin(time * 3.5) * 1.6 : 0;
    const walkBob = isMoving ? Math.abs(Math.sin(walkPhase)) * 3.2 : 0;
    const stride = isMoving ? Math.sin(walkPhase) * 6 : 0;
    const armSwing = isMoving ? Math.sin(walkPhase) * 5 : 0;

    if (mode !== "portrait") {
      ctx.fillStyle = "rgba(0, 0, 0, 0.34)";
      ctx.beginPath();
      const shadowScale = Math.max(0.65, 1 - celBounce * 0.015);
      ctx.ellipse(0, 19, 13 * shadowScale, 5 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.translate(0, -idleBob - walkBob - celBounce);

    if (mode === "celebrate") {
      const pulse = 0.5 + 0.5 * Math.sin(time * 4);
      ctx.strokeStyle = isBoy
        ? `rgba(34, 211, 238, ${0.25 + pulse * 0.3})`
        : `rgba(167, 139, 250, ${0.25 + pulse * 0.3})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -4, 34 + pulse * 4, 0, Math.PI * 2);
      ctx.stroke();

      const symbols = isBoy ? ["{ }", "O(1)", "< />"] : ["[ ]", "DFS", "DP"];
      ctx.font = "bold 10px monospace";
      ctx.textAlign = "center";
      symbols.forEach((sym, i) => {
        const ang = time * 1.6 + (i * Math.PI * 2) / 3;
        const sx = Math.cos(ang) * 42;
        const sy = Math.sin(ang) * 20 - 12 + Math.sin(time * 3 + i) * 4;
        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.78;
        ctx.fillText(sym, sx, sy);
      });
      ctx.globalAlpha = 1;
    }

    if (!isBoy) {
      ctx.fillStyle = hair;
      if (dir === "up") {
        roundRect(ctx, -11, -24, 22, 22, 9);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.ellipse(dir === "left" ? 5 : dir === "right" ? -5 : 0, -10, 12.5, 13, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (mode !== "portrait") {
      if (dir === "left" || dir === "right") {
        ctx.fillStyle = pants;
        roundRect(ctx, -4 + stride * 0.7, 5, 7, 11, 3);
        ctx.fill();
        roundRect(ctx, -3 - stride * 0.7, 5, 7, 11, 3);
        ctx.fill();

        ctx.fillStyle = shoes;
        roundRect(ctx, -4 + stride * 0.7, 14, 8, 4, 2);
        ctx.fill();
        roundRect(ctx, -3 - stride * 0.7, 14, 8, 4, 2);
        ctx.fill();
      } else {
        ctx.fillStyle = pants;
        roundRect(ctx, -8, 5 + Math.max(0, stride * 0.4), 6.5, 11, 2.5);
        ctx.fill();
        roundRect(ctx, 1.5, 5 + Math.max(0, -stride * 0.4), 6.5, 11, 2.5);
        ctx.fill();

        ctx.fillStyle = shoes;
        roundRect(ctx, -8.5, 14 + Math.max(0, stride * 0.4), 7, 4, 2);
        ctx.fill();
        roundRect(ctx, 1.5, 14 + Math.max(0, -stride * 0.4), 7, 4, 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = primary;
    roundRect(ctx, -10, -8, 20, 16, 5);
    ctx.fill();

    if (isBoy) {
      ctx.fillStyle = primaryDark;
      roundRect(ctx, -6, 1, 12, 5, 2);
      ctx.fill();
      ctx.fillStyle = accent;
      ctx.fillRect(-1, -7, 2, 8);
    } else {
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.moveTo(-4, -8);
      ctx.lineTo(4, -8);
      ctx.lineTo(0, 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.arc(5, -2, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    const waveAngle =
      celActive || mode === "celebrate"
        ? -2.2 + Math.sin(time * 10) * 0.35
        : 0;

    if (dir === "left" || dir === "right") {
      const sign = dir === "right" ? 1 : -1;
      ctx.save();
      ctx.translate(sign * 2, -5);
      ctx.rotate(armSwing * 0.08 * sign);
      ctx.fillStyle = primaryDark;
      roundRect(ctx, -3, 0, 6, 11, 3);
      ctx.fill();
      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.arc(0, 11, 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      ctx.save();
      ctx.translate(-11.5, -6);
      ctx.rotate(armSwing * 0.07);
      ctx.fillStyle = primaryDark;
      roundRect(ctx, -2.5, 0, 5, 11, 2.5);
      ctx.fill();
      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.arc(0, 11.5, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(11.5, -6);
      ctx.rotate(waveAngle !== 0 ? waveAngle : -armSwing * 0.07);
      ctx.fillStyle = primaryDark;
      roundRect(ctx, -2.5, 0, 5, 11, 2.5);
      ctx.fill();
      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.arc(0, 11.5, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.fillStyle = skin;
    roundRect(ctx, -10, -25, 20, 18, 8);
    ctx.fill();

    ctx.fillStyle = hair;
    if (isBoy) {
      ctx.beginPath();
      ctx.arc(0, -21, 10.5, Math.PI, 0);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-10, -20);
      ctx.quadraticCurveTo(-4, -25, 2, -20);
      ctx.quadraticCurveTo(6, -24, 10, -20);
      ctx.lineTo(10, -24);
      ctx.lineTo(-10, -24);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, -18, 11.2, Math.PI * 1.08, -Math.PI * 0.08);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(0, -21, 10.8, Math.PI * 0.95, Math.PI * 0.05);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-10, -19);
      ctx.quadraticCurveTo(-2, -26, 10, -17);
      ctx.lineTo(10, -25);
      ctx.lineTo(-10, -25);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = accent;
      roundRect(ctx, 4, -22, 5, 2.6, 1.3);
      ctx.fill();
    }

    if (dir !== "up") {
      const eyeOffsetX = dir === "left" ? -3 : dir === "right" ? 3 : 0;
      const blink = Math.sin(time * 2.1) > 0.97;
      ctx.fillStyle = "#0f172a";

      if (dir === "left" || dir === "right") {
        const ex = dir === "right" ? 4.5 : -4.5;
        if (blink) {
          ctx.fillRect(ex - 2, -16, 4, 1.4);
        } else {
          ctx.beginPath();
          ctx.arc(ex, -16, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        if (blink) {
          ctx.fillRect(-5.5 + eyeOffsetX, -16, 3.2, 1.4);
          ctx.fillRect(2.3 + eyeOffsetX, -16, 3.2, 1.4);
        } else {
          ctx.beginPath();
          ctx.arc(-4 + eyeOffsetX, -16, 1.8, 0, Math.PI * 2);
          ctx.arc(4 + eyeOffsetX, -16, 1.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(-4.6 + eyeOffsetX, -17.2, 1.1, 1.1);
          ctx.fillRect(3.4 + eyeOffsetX, -17.2, 1.1, 1.1);
        }

        ctx.strokeStyle = "#9a3412";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        if (celActive || mode === "celebrate") {
          ctx.arc(0, -12.5, 3, 0.1 * Math.PI, 0.9 * Math.PI);
        } else {
          ctx.arc(0, -13, 2.4, 0.15 * Math.PI, 0.85 * Math.PI);
        }
        ctx.stroke();

        ctx.fillStyle = "rgba(251, 113, 133, 0.28)";
        ctx.beginPath();
        ctx.arc(-6.4, -13, 1.8, 0, Math.PI * 2);
        ctx.arc(6.4, -13, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawNpc(ctx, npc, time) {
    const { x, y, color = "#f59e0b", name = "Mentor" } = npc;
    const bob = Math.sin(time * 2.6 + x * 0.05) * 1.4;
    ctx.save();
    ctx.translate(x, y);

    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath();
    ctx.ellipse(0, 18, 12, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, -bob);
    ctx.fillStyle = "#1e293b";
    roundRect(ctx, -7, 5, 5.5, 11, 2);
    ctx.fill();
    roundRect(ctx, 1.5, 5, 5.5, 11, 2);
    ctx.fill();

    ctx.fillStyle = color;
    roundRect(ctx, -9, -8, 18, 15, 5);
    ctx.fill();

    ctx.fillStyle = "#f5cba7";
    roundRect(ctx, -9, -24, 18, 17, 7);
    ctx.fill();

    ctx.fillStyle = "#334155";
    roundRect(ctx, -9, -25, 18, 7, 4);
    ctx.fill();
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(-6.5, -18, 5, 4);
    ctx.strokeRect(1.5, -18, 5, 4);

    ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
    roundRect(ctx, -28, -40, 56, 14, 6);
    ctx.fill();
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "bold 9px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(name, 0, -30);

    ctx.restore();
  }

  /**
   * Draws glass office cabin partitions & interior walls
   */
  function drawOfficeWall(ctx, wall, accent = "#38bdf8") {
    const { x, y, w, h, style = "glass", label } = wall;
    ctx.save();

    // Soft drop shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
    roundRect(ctx, x + 2, y + 3, w, h, 3);
    ctx.fill();

    if (style === "glass") {
      // Frosted glass office partition with aluminum frame
      ctx.fillStyle = "rgba(148, 163, 184, 0.22)";
      roundRect(ctx, x, y, w, h, 3);
      ctx.fill();
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Glowing glass top highlight
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.4;
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 1, y + 1, Math.max(1, w - 2), Math.max(1, h - 2));
      ctx.globalAlpha = 1;

      // Mullion posts along longer dimension
      ctx.fillStyle = "#475569";
      if (w > h) {
        for (let px = x + 48; px < x + w - 12; px += 52) {
          ctx.fillRect(px, y, 3, h);
        }
      } else {
        for (let py = y + 48; py < y + h - 12; py += 52) {
          ctx.fillRect(x, py, w, 3);
        }
      }
    } else {
      // Solid architectural wood-slate partition
      ctx.fillStyle = "#334155";
      roundRect(ctx, x, y, w, h, 3);
      ctx.fill();
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    if (label) {
      ctx.font = "bold 9px Inter, sans-serif";
      const tw = ctx.measureText(label).width + 12;
      ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
      roundRect(ctx, x + w / 2 - tw / 2, y - 14, tw, 13, 4);
      ctx.fill();
      ctx.fillStyle = "#cbd5e1";
      ctx.textAlign = "center";
      ctx.fillText(label, x + w / 2, y - 5);
    }

    ctx.restore();
  }

  function drawOfficeStation(ctx, station, opts) {
    const { completed = false, near = false, unlocked = false, time = 0 } = opts;
    const { x, y, w, h, kind, label } = station;

    ctx.save();

    if (near) {
      const glowPulse = 0.45 + 0.3 * Math.sin(time * 5);
      ctx.strokeStyle =
        kind === "elevator"
          ? unlocked
            ? `rgba(52, 211, 153, ${glowPulse})`
            : `rgba(251, 113, 133, ${glowPulse})`
          : kind === "promotion"
          ? `rgba(251, 191, 36, ${glowPulse})`
          : `rgba(34, 211, 238, ${glowPulse})`;
      ctx.lineWidth = 3;
      roundRect(ctx, x - 5, y - 5, w + 10, h + 10, 12);
      ctx.stroke();
    }

    if (kind === "logic") {
      // Bright Studio Whiteboard with colorful sticky notes & marker tray
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      roundRect(ctx, x + 2, y + 4, w, h, 8);
      ctx.fill();

      ctx.fillStyle = "#57534e";
      roundRect(ctx, x, y, w, h, 8);
      ctx.fill();
      ctx.fillStyle = completed ? "#ecfdf5" : "#fffdf7";
      roundRect(ctx, x + 5, y + 5, w - 10, h - 14, 5);
      ctx.fill();

      ctx.strokeStyle = completed ? "#16a34a" : "#0284c7";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 12, y + 17);
      ctx.lineTo(x + w * 0.5, y + 17);
      ctx.moveTo(x + 12, y + 25);
      ctx.lineTo(x + w - 20, y + 25);
      ctx.stroke();

      // Colorful sticky notes
      ctx.fillStyle = "#fde047";
      ctx.fillRect(x + w - 26, y + 11, 10, 9);
      ctx.fillStyle = completed ? "#22c55e" : "#fb7185";
      ctx.fillRect(x + w - 15, y + 11, 8, 9);

      ctx.fillStyle = "#78716c";
      ctx.fillRect(x + 14, y + h - 8, w - 28, 4);
    } else if (kind === "challenge") {
      // Realistic Executive Coding Desk: wood-trimmed table + ergonomic swivel chair + dual monitors + lamp + mug
      ctx.fillStyle = "rgba(0,0,0,0.32)";
      roundRect(ctx, x + 2, y + 12, w, h - 8, 8);
      ctx.fill();

      // Ergonomic swivel chair behind/below desk
      ctx.fillStyle = "#1e293b";
      roundRect(ctx, x + w * 0.34, y + h - 3, w * 0.32, 10, 5);
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      roundRect(ctx, x + w * 0.37, y + h + 2, w * 0.26, 6, 3);
      ctx.fill();

      // Desk wood-slate top
      ctx.fillStyle = "#452c1e";
      roundRect(ctx, x, y + 9, w, h - 10, 7);
      ctx.fill();
      ctx.fillStyle = "#5c3a28";
      roundRect(ctx, x + 3, y + 11, w - 6, h - 16, 5);
      ctx.fill();

      // Desk blotter mat & keyboard
      ctx.fillStyle = "#0f172a";
      roundRect(ctx, x + w * 0.24, y + 26, w * 0.52, 13, 3);
      ctx.fill();
      ctx.fillStyle = "#334155";
      ctx.fillRect(x + w * 0.3, y + 29, w * 0.36, 5);

      // Coffee mug on desk corner
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.arc(x + w - 13, y + 32, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#78350f";
      ctx.beginPath();
      ctx.arc(x + w - 13, y + 32, 2.3, 0, Math.PI * 2);
      ctx.fill();

      // Dual monitors
      const monW = (w - 22) / 2;
      [x + 8, x + 14 + monW].forEach((mx, idx) => {
        ctx.fillStyle = "#090d16";
        roundRect(ctx, mx, y + 1, monW, 18, 3);
        ctx.fill();
        ctx.strokeStyle = completed ? "#34d399" : "#f59e0b";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(mx + 1, y + 2, monW - 2, 16);

        ctx.fillStyle = completed ? "#34d399" : idx === 0 ? "#38bdf8" : "#fbbf24";
        const barW = 8 + ((Math.sin(time * 2 + idx) + 1) * 0.5) * (monW - 14);
        ctx.fillRect(mx + 4, y + 6, barW, 2.5);
        ctx.fillRect(mx + 4, y + 11, Math.max(6, monW - 12), 2.5);
      });
    } else if (kind === "promotion") {
      // Crimson-Gold Executive Promotion Exam Podium
      ctx.fillStyle = "rgba(251, 191, 36, 0.16)";
      roundRect(ctx, x - 6, y - 6, w + 12, h + 12, 14);
      ctx.fill();

      ctx.fillStyle = "#450a0a";
      roundRect(ctx, x, y, w, h, 10);
      ctx.fill();
      ctx.strokeStyle = completed ? "#34d399" : "#fbbf24";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Gold screen & emblem
      ctx.fillStyle = "#1c1917";
      roundRect(ctx, x + 10, y + 8, w - 20, h - 22, 6);
      ctx.fill();
      ctx.fillStyle = completed ? "#34d399" : "#fbbf24";
      ctx.font = "bold 13px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(completed ? "★ PROMOTED" : "★ PROMOTION EXAM", x + w / 2, y + h / 2 + 2);
    } else if (kind === "elevator") {
      ctx.fillStyle = "#1e293b";
      roundRect(ctx, x, y, w, h, 8);
      ctx.fill();

      ctx.fillStyle = unlocked ? "#0f2933" : "#1a1f2e";
      roundRect(ctx, x + 6, y + 12, w - 12, h - 16, 4);
      ctx.fill();
      ctx.strokeStyle = unlocked ? "#34d399" : "#fb7185";
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 6, y + 12, w - 12, h - 16);

      ctx.strokeStyle = "#475569";
      ctx.beginPath();
      ctx.moveTo(x + w / 2, y + 12);
      ctx.lineTo(x + w / 2, y + h - 4);
      ctx.stroke();

      ctx.fillStyle = unlocked ? "#10b981" : "#ef4444";
      roundRect(ctx, x + w / 2 - 18, y + 2, 36, 8, 4);
      ctx.fill();
    }

    const tagText =
      kind === "elevator"
        ? unlocked
          ? "▲ ELEVATOR OPEN"
          : "🔒 ELEVATOR"
        : kind === "promotion"
        ? completed
          ? "✓ PROMOTION PASSED"
          : "🏆 RAPID REVISION EXAM"
        : completed
        ? `✓ ${label}`
        : kind === "logic"
        ? `📖 ${label}`
        : `💻 ${label}`;

    ctx.font = "bold 10.5px Inter, Segoe UI, sans-serif";
    const textW = ctx.measureText(tagText).width + 14;
    const tagX = x + w / 2 - textW / 2;
    const tagY = y - 20;

    ctx.fillStyle = completed ? "#dcfce7" : kind === "promotion" ? "#fef3c7" : "#fffdf7";
    roundRect(ctx, tagX, tagY, textW, 17, 6);
    ctx.fill();
    ctx.strokeStyle = "#1c1917";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle =
      kind === "elevator"
        ? unlocked
          ? "#14532d"
          : "#9f1239"
        : completed
        ? "#14532d"
        : "#1c1917";
    ctx.textAlign = "center";
    ctx.fillText(tagText, x + w / 2, tagY + 12);

    ctx.restore();
  }

  function drawDecorProp(ctx, prop, time) {
    const { x, y, w, h, type } = prop;
    ctx.save();
    if (type === "plant") {
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.beginPath();
      ctx.ellipse(x + w / 2, y + h - 2, w * 0.36, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#7c2d12";
      roundRect(ctx, x + 6, y + h - 14, w - 12, 14, 4);
      ctx.fill();
      ctx.fillStyle = "#15803d";
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h - 18, w * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#22c55e";
      ctx.beginPath();
      ctx.arc(x + w / 2 - 4, y + h - 22, w * 0.28, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === "table") {
      // Executive / Conference Table with chairs tucked around top & bottom + laptops
      const chairPositions = [0.22, 0.5, 0.78];
      chairPositions.forEach((p) => {
        const cx = x + w * p - 9;
        ctx.fillStyle = "#1e293b";
        roundRect(ctx, cx, y - 6, 18, 8, 4);
        ctx.fill();
        roundRect(ctx, cx, y + h - 2, 18, 8, 4);
        ctx.fill();
      });

      ctx.fillStyle = "rgba(0,0,0,0.32)";
      roundRect(ctx, x + 3, y + 4, w, h, 12);
      ctx.fill();

      ctx.fillStyle = "#4b3222";
      roundRect(ctx, x, y, w, h, 12);
      ctx.fill();
      ctx.strokeStyle = "#785038";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Inner glass conference inlay + laptops + speakerphone
      ctx.fillStyle = "rgba(15, 23, 42, 0.55)";
      roundRect(ctx, x + 16, y + 14, w - 32, h - 28, 6);
      ctx.fill();
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(x + 22, y + 6, 16, 7);
      ctx.fillRect(x + w - 38, y + h - 13, 16, 7);
      ctx.fillStyle = "#22d3ee";
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h / 2, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === "desk") {
      // Standard Office Desk with chair, monitor, lamp
      ctx.fillStyle = "#1e293b";
      roundRect(ctx, x + w * 0.35, y + h - 3, w * 0.3, 8, 4);
      ctx.fill();
      ctx.fillStyle = "#4b3222";
      roundRect(ctx, x, y, w, h - 2, 6);
      ctx.fill();
      ctx.strokeStyle = "#6b4832";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Laptop on desk
      ctx.fillStyle = "#0f172a";
      roundRect(ctx, x + 10, y + 7, 22, 14, 2);
      ctx.fill();
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(x + 12, y + 9, 18, 9);
      // Notebook
      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(x + w - 20, y + 10, 11, 14);
    } else if (type === "bookshelf") {
      ctx.fillStyle = "#3f2a1d";
      roundRect(ctx, x, y, w, h, 5);
      ctx.fill();
      ctx.strokeStyle = "#6b4832";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      const colors = ["#38bdf8", "#a78bfa", "#34d399", "#fbbf24", "#fb7185"];
      for (let bx = x + 6; bx < x + w - 10; bx += 9) {
        ctx.fillStyle = colors[Math.floor(bx) % colors.length];
        ctx.fillRect(bx, y + 6, 6, h - 12);
      }
    } else if (type === "reception") {
      ctx.fillStyle = "rgba(0,0,0,0.3)";
      roundRect(ctx, x + 2, y + 3, w, h, 9);
      ctx.fill();
      ctx.fillStyle = "#1e293b";
      roundRect(ctx, x, y, w, h, 9);
      ctx.fill();
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(x + 10, y + 4, w - 20, 4);
      ctx.fillStyle = "#0f172a";
      roundRect(ctx, x + 14, y + 12, 24, 14, 3);
      ctx.fill();
    } else if (type === "watercooler") {
      ctx.fillStyle = "#cbd5e1";
      roundRect(ctx, x + 4, y + 14, w - 8, h - 14, 4);
      ctx.fill();
      ctx.fillStyle = "#38bdf8";
      roundRect(ctx, x + 6, y + 2, w - 12, 14, 6);
      ctx.fill();
    } else if (type === "server") {
      ctx.fillStyle = "#0f172a";
      roundRect(ctx, x, y, w, h, 6);
      ctx.fill();
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      for (let r = 0; r < 3; r++) {
        const blink = Math.sin(time * 4 + r * 1.7 + x) > 0;
        ctx.fillStyle = blink ? "#22d3ee" : "#34d399";
        ctx.fillRect(x + 7, y + 8 + r * 11, 4, 4);
        ctx.fillStyle = "#334155";
        ctx.fillRect(x + 14, y + 8 + r * 11, w - 20, 4);
      }
    } else if (type === "sofa") {
      ctx.fillStyle = "#312e81";
      roundRect(ctx, x, y, w, h, 9);
      ctx.fill();
      ctx.fillStyle = "#4338ca";
      roundRect(ctx, x + 5, y + 5, w - 10, h - 14, 6);
      ctx.fill();
    } else if (type === "coffee") {
      ctx.fillStyle = "#27272a";
      roundRect(ctx, x, y, w, h, 6);
      ctx.fill();
      ctx.fillStyle = "#a16207";
      ctx.fillRect(x + 8, y + 6, w - 16, 10);
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(x + 12, y + 20, 8, 8);
    }
    ctx.restore();
  }

  /**
   * Draws an illustrated colorful campus building for Java, Python, C, or C++
   */
  function drawBuildingPreview(ctx, buildingId, selected, time) {
    const W = ctx.canvas.width;
    const H = ctx.canvas.height;
    ctx.clearRect(0, 0, W, H);

    const palettes = {
      java: { sky: "#ffedd5", body: "#ea580c", trim: "#fed7aa", roof: "#9a3412", sign: "JAVA", flag: "#f59e0b" },
      python: { sky: "#dbeafe", body: "#2563eb", trim: "#fde047", roof: "#1e3a8a", sign: "PY", flag: "#facc15" },
      c: { sky: "#ccfbf1", body: "#0f766e", trim: "#fdba74", roof: "#134e4a", sign: "C", flag: "#fb923c" },
      cpp: { sky: "#dcfce7", body: "#15803d", trim: "#e9d5ff", roof: "#14532d", sign: "C++", flag: "#a855f7" }
    };
    const p = palettes[buildingId] || palettes.java;

    // Sky & Lawn
    ctx.fillStyle = p.sky;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#86efac";
    ctx.fillRect(0, H - 18, W, 18);
    ctx.fillStyle = "#292524";
    ctx.fillRect(0, H - 19, W, 2);

    const bob = selected ? Math.sin(time * 4) * 2 : 0;
    ctx.save();
    ctx.translate(0, -bob);

    // Building Shadow & Main Tower Body
    const bx = 48;
    const bw = 94;
    const by = 26;
    const bh = 76;

    ctx.fillStyle = "rgba(28, 25, 23, 0.18)";
    roundRect(ctx, bx + 5, by + 5, bw, bh, 4);
    ctx.fill();

    ctx.fillStyle = p.body;
    ctx.strokeStyle = "#1c1917";
    ctx.lineWidth = 2.4;
    roundRect(ctx, bx, by, bw, bh, 4);
    ctx.fill();
    ctx.stroke();

    // Pitched Roof / Crown
    ctx.fillStyle = p.roof;
    ctx.beginPath();
    ctx.moveTo(bx - 6, by + 2);
    ctx.lineTo(bx + bw / 2, by - 16);
    ctx.lineTo(bx + bw + 6, by + 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Rooftop Flag
    ctx.strokeStyle = "#1c1917";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bx + bw / 2, by - 16);
    ctx.lineTo(bx + bw / 2, by - 25);
    ctx.stroke();
    ctx.fillStyle = p.flag;
    const wave = Math.sin(time * 5 + bx) * 2;
    ctx.beginPath();
    ctx.moveTo(bx + bw / 2, by - 25);
    ctx.lineTo(bx + bw / 2 + 16, by - 22 + wave);
    ctx.lineTo(bx + bw / 2, by - 18);
    ctx.closePath();
    ctx.fill();

    // Lit Office Windows (3 floors x 3 cols)
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const wx = bx + 11 + c * 26;
        const wy = by + 12 + r * 20;
        const lit = selected || (r + c) % 2 === 0;
        ctx.fillStyle = lit ? "#fef08a" : "#bfdbfe";
        roundRect(ctx, wx, wy, 18, 13, 2);
        ctx.fill();
        ctx.strokeStyle = "#1c1917";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    // Entrance Awning & Double Glass Door
    ctx.fillStyle = p.trim;
    roundRect(ctx, bx + 26, by + bh - 23, 42, 7, 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#e0f2fe";
    roundRect(ctx, bx + 33, by + bh - 16, 28, 16, 2);
    ctx.fill();
    ctx.stroke();

    // Language Crest Sign
    ctx.fillStyle = "#fffdf7";
    roundRect(ctx, bx + bw / 2 - 20, by + 2, 40, 14, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#1c1917";
    ctx.font = "900 9.5px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(p.sign, bx + bw / 2, by + 12);

    // Side Shrubs / Trees
    [[26, H - 24], [164, H - 24]].forEach(([tx, ty]) => {
      ctx.fillStyle = "#16a34a";
      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(tx, ty, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    ctx.restore();
  }

  root.sprites = {
    drawCharacter,
    drawNpc,
    drawOfficeWall,
    drawOfficeStation,
    drawDecorProp,
    drawBuildingPreview
  };
})(typeof window !== "undefined" ? window : globalThis);
