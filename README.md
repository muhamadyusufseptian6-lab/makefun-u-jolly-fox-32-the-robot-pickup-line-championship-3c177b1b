# The Robot Pickup Line Championship

[![make.fun](https://make.fun/badge/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b.svg)](https://make.fun/competitions/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b)
[![rank](https://make.fun/badge/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b/muhamadyusufseptian6-lab/makefun-u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b/rank.svg)](https://make.fun/competitions/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b)
[![reward](https://make.fun/badge/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b/muhamadyusufseptian6-lab/makefun-u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b/reward.svg)](https://make.fun/competitions/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b)

One pickup line, written for a robot to say out loud — built for the
[Robot Pickup Line Championship](https://make.fun/competitions/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b)
on make.fun. A robot, a lidar, and a crush it can't debug. What could
possibly go wrong?

## The line

> I scanned this room 214 times today. My lidar stalls on you every pass — the manual calls it a fault, but faults don't happen every Tuesday at 6 p.m.

## Why this line?

The robot did the math: 214 scans, one stall, every single time. The
manual says it's a fault. The robot says the manual has never been in
love. The joke is the robot's, start to finish — sensors, a glitch it
can't explain away, and a schedule so specific it can only mean one
thing. No beep pasted on a human line; the machine did the flirting
itself.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) writes that single line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. That's the whole trick: no config, no
dependencies, no drama — the program is just the courier, the line does
the charming.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/robot-pickup-out node main.ts
cat /tmp/robot-pickup-out/entry.txt
```

## Referral

Playing make.fun too? Use referral code **515temp1** when you sign up —
robots need wingmen too.
