# Build your first UI5 app

<script setup>
import Workshop from '../.vitepress/theme/Workshop.vue'
</script>

Follow a click from the browser to the event handler. Open each exercise in a new tab and check it off when you see the expected result. The preview simulates simple events. Use the exported project for the actual CAP round trip.

<Workshop />

## What happens on a click?

<figure class="roundtrip" aria-label="UI5 and CAP round trip">
  <div><strong>1 · UI5 browser</strong><br>Input → Button → GREET</div>
  <span>↓ Changed values and event</span>
  <div><strong>2 · CAP route</strong><br>Authenticate and restore the app draft</div>
  <span>↓ Dispatch the event</span>
  <div><strong>3 · main(client)</strong><br>Update fields and call application services</div>
  <span>↓ Save the draft and send the response</span>
  <div><strong>4 · UI5 browser</strong><br>Apply model changes or render a new view</div>
</figure>

Explore the [client API](../api/client), [wire protocol](../reference/protocol) and [runtime architecture](../reference/architecture).
