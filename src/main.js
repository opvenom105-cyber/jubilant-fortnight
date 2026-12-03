
const topic = document.querySelector("#topic");
const duration = document.querySelector("#duration");
const platform = document.querySelector("#platform");
const tone = document.querySelector("#tone");
const generate = document.querySelector("#generate");

generate.addEventListener("click", () => {
  const idea = topic.value.trim();

  if (!idea) {
    alert("Please enter your video topic first.");
    return;
  }

  const seconds = parseInt(duration.value);
  const scenesCount = Math.max(3, Math.ceil(seconds / 10));

  const script = `VIDEO TOPIC: ${idea}

HOOK:
Have you ever wondered about ${idea}?

MAIN SCRIPT:
${idea} is more interesting than you might think.
Let's explore what happens, why it happens, and the science behind it.
Stay until the end to discover the most surprising part.

ENDING:
Now you know something new. Follow for more amazing facts!`;

  const scenes = Array.from({ length: scenesCount }, (_, i) =>
    `SCENE ${i + 1}:
Duration: ${Math.floor(seconds / scenesCount)} seconds
Visual: Show ${idea} in a ${tone.value} style.
Camera: Smooth cinematic camera movement.
Format: Vertical 9:16, realistic details.
No watermark, no logos, no extra text.`
  ).join("\n\n");

  const social = `TITLE:
The Interesting Truth About ${idea}

PLATFORM:
${platform.value}

DESCRIPTION:
Discover the fascinating story behind ${idea}.
Watch till the end and follow for more interesting videos.

#facts #science #knowledge #shorts`;

  document.querySelector("#script").textContent = script;
  document.querySelector("#scenes").textContent = scenes;
  document.querySelector("#social").textContent = social;

  document.querySelector("#empty").hidden = true;
  document.querySelector("#result").hidden = false;
});

document.querySelectorAll("[data-copy]").forEach(button => {
  button.addEventListener("click", async () => {
    const target = button.dataset.copy;
    const text = document.querySelector(`#${target}`).textContent;
    await navigator.clipboard.writeText(text);
    button.textContent = "Copied!";
  });
});
