import { readFileSync } from "node:fs";

let sample_case = `
  vvvvvv
`

const input = readFileSync("day02.txt", "utf8");

const lines : string[] = input
  .split(/\r?\n/)
  .map(line => line.trim())
  .filter(line => line.length > 0)
  .map(line => line)

let program = lines[0]

console.log(program)

let waypoints = 'roygbv'
for (let i = 0; i < 10; i++) {
  waypoints += waypoints
}

console.log(waypoints)

let star1 = 0;

if (program) {
  let robot_position = 0
  let steps_walked = 0
  let next_waypoint = ""
  while (program.length > 0) {
    next_waypoint = program.slice(0, 1)
    program = program.slice(1, program.length)
    console.log(next_waypoint, program)
    if (next_waypoint == waypoints.slice(0, 1)) {
      waypoints = waypoints.slice(1, waypoints.length)
      steps_walked = waypoints.indexOf(next_waypoint) + 1
      waypoints = waypoints.slice(steps_walked-1,waypoints.length)
    } else {
      steps_walked = waypoints.indexOf(next_waypoint)
      waypoints = waypoints.slice(steps_walked,waypoints.length)
    }
    console.log(steps_walked, waypoints)
    star1 += steps_walked
  }
}

console.log(star1)