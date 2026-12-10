# Provider adapters

JsonChatProvider implements a stateless JSON chat-completions transport with a configurable endpoint and model, timeout, response size limit, output token limit and no tool execution. It sends exactly one system message and one serialized packet per invocation, never previous provider conversations. The endpoint must support JSON response format and max_tokens. HTTPS is required except loopback. Redirects are forbidden. This does not prove a remote provider's internal isolation or validate pricing. Real provider compatibility is pending a credentialed smoke test. Do not send secrets or private player records to unapproved providers.

NexDK is a backend SDK; keep the game API adapter separate from model-provider interfaces until a supported published driver exists. See docs/integration-boundaries.md.
