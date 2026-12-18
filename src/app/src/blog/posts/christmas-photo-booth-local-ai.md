---
title: "My Christmas photo booth ran its AI at home. Here is the nerdy part."
slug: "christmas-photo-booth-local-ai"
date: "2026-12-14"
excerpt: "For our Christmas party I built a photo booth that drops guests into a generated Christmas scene, with every model running on a Mac mini at home. The trick was not generating people. It was refusing to."
image: "/blog/christmas-photo-booth-local-ai.jpg"
status: "Published"
sources:
  - label: "ComfyUI, node based diffusion engine and API"
    url: "https://github.com/Comfy-Org/ComfyUI"
  - label: "Stability AI, SD-Turbo model card"
    url: "https://huggingface.co/stabilityai/sd-turbo"
  - label: "ComfyUI docs, BiRefNet background removal"
    url: "https://docs.comfy.org/tutorials/utility/remove-background-birefnet-v2"
---

For our Christmas party this year, I built a photo booth. Guests stood in front of a laptop camera, tapped a button, got a 3-2-1 countdown, and about thirteen seconds later they appeared on the projector, dropped into a glowing Christmas scene with a huge tree, falling snow, and fireplace light.

No cloud service touched those photos. Every model ran on the Mac mini in my rack at home. This is the nerdy version of how, because the interesting part is not that local AI can do this. It is the three decisions that made it fast enough, and honest enough, for a party.

## The shape of the thing

The booth is deliberately boring around the edges:

| Piece | Job |
|---|---|
| Laptop camera page | Countdown, capture, show the result |
| `server.mjs` | One dependency-free Node file: serves the pages, queues photos one at a time, saves originals and results |
| ComfyUI | Runs the image workflow as a node graph, driven over its HTTP API |
| Projector page | Polls every 2 seconds and shows each new result full screen |
| Party app feed | Shows recent results only. Originals are never served |

ComfyUI is a node based engine for diffusion models: instead of one Generate button, you wire loaders, text encoders, samplers, and decoders into a graph, and the same graph can be queued through its API. My booth never opens the ComfyUI interface. The Node server uploads the photo, posts the workflow as JSON, polls for the finished image, and serves it back. The graph is just data.

One hosting detail mattered. The web app runs in Docker, but ComfyUI runs natively on the Mac mini, because Docker on a Mac has no GPU access. The container reaches ComfyUI on the host, and ComfyUI uses the M4 chip through MPS, Apple's GPU framework. Put the model in the container and it falls back to CPU, and a party trick becomes a queue nobody waits for.

## Decision one: pick the fast model, not the good one

I already had Z-Image Turbo on the mini, a much newer model. Its logs said about 8 minutes per image. At a party, 8 minutes is not a photo booth. It is a rumour.

So the booth uses SD Turbo, a distilled version of Stable Diffusion 2.1 that Stability AI trained for real-time synthesis. Distillation here means a big teacher model is compressed into a student that needs only 1 to 4 sampling steps instead of the usual dozens. The checkpoint is about 4.9 GB, and at 640 by 640 it measured 19.2 seconds for the first photo including model load, and about 13 seconds warm, end to end through the deployed container.

> A photo booth is a latency budget with tinsel on it. Thirteen seconds keeps a line moving. Eight minutes ends the feature.

The trade is real: SD Turbo backgrounds are softer and less detailed than a modern model would paint. Nobody at a Christmas party grades the background. They look for themselves.

## Decision two: never generate the people

My first version did the obvious thing: image-to-image, feeding the guest photo into the model with a Christmas prompt and a denoise setting. It failed in the instructive way. At low denoise, almost nothing changed. At denoise high enough to get real Christmas, faces drifted and likeness melted. There was no setting where both worked, because I was asking one knob to do two opposite jobs.

The fix was to split the image in two:

1. **Segment the people.** BiRefNet, a 424 MB background removal model built for high-resolution dichotomous segmentation, produces a mask of the foreground. Dichotomous is the nerdy word for exactly two classes: subject, and everything else. Its whole design goal is clean boundaries, including hair.
2. **Generate only the background.** SD Turbo inpaints the masked-out region at denoise 0.95, so the room is almost fully repainted as a Christmas scene, while the people region is protected.
3. **Composite the originals back.** The untouched pixels of the guests go on top of the generated scene. Likeness is preserved exactly, because those pixels were never generated at all.

That last point is why there are no AI Santa hats or matching sweaters in the results. The model never gets to dress anyone. It paints the room, and the people stay themselves, which at a family party is the whole point.

Here is the heart of the workflow, trimmed from the server code. Each entry is one ComfyUI node, and the arrays are wires to other nodes:

```js title="The workflow graph, trimmed"
const workflow = {
  '1':  { class_type: 'CheckpointLoaderSimple',
          inputs: { ckpt_name: 'sd_turbo.safetensors' } },
  '4':  { class_type: 'CLIPTextEncode',
          inputs: { text: PROMPT, clip: ['1', 1] } },
  '10': { class_type: 'LoadBackgroundRemovalModel',
          inputs: { bg_removal_name: 'birefnet.safetensors' } },
  '11': { class_type: 'RemoveBackground',
          inputs: { bg_removal_model: ['10', 0], image: ['3', 0] } },
  '7':  { class_type: 'KSampler',
          inputs: { steps: STEPS, cfg: CFG, denoise: 0.95,
                    sampler_name: 'euler_ancestral',
                    model: ['1', 0], positive: ['4', 0] } },
}
```

And the prompt does less work than you would expect, because it only has to describe an empty room:

```text title="The background prompt"
magical Christmas scene background, huge decorated Christmas tree
with glowing ornaments and twinkling fairy lights, garland and
wreaths, falling snow, warm cozy fireplace glow, vibrant saturated
colours, joyful Christmas card artwork, empty scene, no people
```

`empty scene, no people` is load-bearing. Without it, the model helpfully paints extra guests into the background, and suddenly there are strangers at your party.

## Decision three: local means private, and also means mine to switch off

Running this at home was not just a latency choice. Guest photos, including kids, never left the house. Originals were saved to a local folder with timestamped names and never served to anyone. Only finished results appeared in the party feed, and the whole booth, container, DNS record, and all, came down the day after the party. ComfyUI stayed, because I have other uses for it. The booth did not.

There is a security footnote I wrote in the project notes in capital letters, more or less: ComfyUI has no authentication, so it stays on the home network and port 8188 never gets forwarded to the internet. Local AI is private by default, but only if you treat the API like what it is, an unauthenticated GPU with a web server attached.

## What I would steal for the next build

- **Budget latency first, then choose the model.** The best model that misses the moment is the wrong model.
- **Segment, generate, composite beats one clever prompt.** Protecting the subject with a mask solved likeness completely, where tuning denoise never could.
- **A node graph as JSON is a great API.** Building the workflow in code meant the booth was one small Node file with zero dependencies.
- **Warm the model up before guests arrive.** The first photo pays the load time. Make sure a test photo pays it instead.

The booth is archived now, and the photos live on the mini. But the pattern is staying with me: small distilled model, hard mask around the humans, everything on hardware I own. That is a recipe I can reuse long after the tree comes down.
