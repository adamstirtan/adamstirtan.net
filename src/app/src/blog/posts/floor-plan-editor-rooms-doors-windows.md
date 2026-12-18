---
title: "I built my client a floor-plan editor that sketches rooms in minutes"
slug: "floor-plan-editor-rooms-doors-windows"
date: "2026-12-07"
excerpt: "A client needed floor-plan sketches without the CAD learning curve, so I built an editor for rooms, doors, and windows, rectangles and polygons alike, with snapping and plain JSON underneath."
image: "/blog/floor-plan-editor-rooms-doors-windows.jpg"
status: "Published"
sources:
  - label: "MDN Web Docs, Pointer events"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events"
  - label: "W3C, Pointer Events specification"
    url: "https://www.w3.org/TR/pointerevents/"
---

Most floor-plan tools want to become CAD. Furniture libraries, fixtures, 3D walkthroughs, material lists. My client needed something else: a fast way to sketch a space and answer one question well. Where are the rooms, how big are they, and where do the doors and windows sit?

So I built them an editor around exactly that. Rooms on a grid, rectangles by default and polygons when the shape needs it, with doors and windows attached to room walls, and nothing else competing for attention.

![Floor-plan editor canvas with seven rectangular rooms, room dimensions, orange door lines with swing arcs, and blue window lines](/blog/floor-plan-editor-rooms-doors-windows-canvas.png)

## Rooms start as rectangles, polygons when needed

Most rooms start as a rectangle with a name, a position, and a width and height in feet. You drag a room to move it, drag its corner handle to resize it, or type exact numbers into fields for `x`, `y`, `width`, and `height`. When a room is L-shaped or has an angled wall, you draw it as a polygon instead, placing each corner on the grid. The editor checks the outline as you go: walls cannot cross each other, and every wall has to be a real segment, not a doubled-back line. The canvas shows each room name with its dimensions, so a plan reads at a glance without opening anything.

| Piece | What it does |
|---|---|
| Room | A named rectangle, or a polygon outline drawn corner by corner |
| Door | A line on a room edge, with a dashed swing arc |
| Window | A line on a room edge, drawn in a different colour |
| Grid | 1 ft minor lines, 5 ft major lines |

That narrow model is the whole point. Rectangles cover most rooms, polygons cover the L-shaped and angled ones, and neither asks you to learn CAD. What it buys is speed: placing seven rooms takes minutes, and every number on screen means something.

## Snapping does the quiet work

Dragging rooms around freehand produces plans that look almost aligned, which is worse than obviously rough. So the editor snaps in two ways:

- Positions and sizes round to the nearest 0.5 ft.
- When a room edge comes within 0.35 ft of another room edge, it snaps flush to that edge and shows a guide line. Polygon corners snap to nearby walls the same way.
- Holding `Shift` turns snapping off when you really do want an odd offset.

> The rule I kept coming back to: rooms should click together like tiles, and the editor should never make you nudge a wall by eye.

Resizing follows the same rules. The right and bottom edges snap to neighbouring rooms, so a hallway can end exactly where the bathroom begins.

## Doors and windows belong to an edge

A door or window is not a free-floating drawing. It belongs to one room, sits on one of its walls, and has an offset along that wall plus a length. On a polygon room the walls are numbered, so an opening on Wall 3 stays on Wall 3. Move the room and its openings move with it. Resize the room and the opening stays attached to its wall.

Doors get a dashed arc showing the swing. Windows are a thicker blue line. Both are simple, and both are enough to read a plan: you can see how you enter a room and where the light comes from.

## The plan is just JSON

Under the canvas, the whole plan is a small JSON document: a list of rooms and a list of openings. Here is a trimmed example of one room entry:

```json title="One room, trimmed"
{
  "id": "kitchen",
  "name": "Kitchen",
  "x": 34,
  "y": 2,
  "width": 24,
  "height": 16
}
```

A polygon room adds a `vertices` list of corner points to that same shape. That makes the rest easy. The editor can export the plan as JSON and import it back, save it in browser storage, and render the canvas to a PNG for sharing. No database, no account, no file format to invent. If I ever need this data somewhere else, JSON is already the interchange format everything speaks.

The drawing itself is SVG, and dragging uses Pointer Events, the browser standard that gives mouse, touch, and pen one shared set of events such as `pointerdown` and `pointermove`. One code path handles all three input types.

## Focused on purpose

The scope stays tight, and that is why it is fast to use:

- Walls are straight segments. No curves.
- There is no furniture, fixture, or appliance layer.

I like that list. Each item is a decision, not an oversight, and each one keeps the editor fast to open and obvious to use. It covers the sketch my client actually needs, in minutes, and the JSON underneath leaves the door open, pun intended, for whatever comes next.
