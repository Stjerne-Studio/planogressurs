import { initBotId } from "botid/client/core"

// The contact form's server action posts to the page it lives on, so the page path is what gets protected.
initBotId({
  protect: [{ path: "/kontakt", method: "POST" }],
})
