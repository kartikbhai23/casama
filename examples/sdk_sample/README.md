# sdk_sample: a minimal Casama SDK app

A minimal external Dart app using `casama_sdk` that signs up (or in), creates a workspace, adds a model key, creates a bot, and streams one run live from the Casama API. See the [SDK guide](https://docs.casama.ai/develop/sdk) for full documentation.

> **Note:** `dependency_overrides` in `pubspec.yaml` points at the local packages until `0.1.0` is published on pub.dev.

## Try it

Run the sample from `examples/sdk_sample`:

```sh
dart run bin/sample.dart --api http://localhost:8787 --email you@example.com --password ... \
  --key "$OPENROUTER_API_KEY" --message "Say hello"
```

### Required flags

- `--email`: Account email to sign up or sign in with.
- `--password`: Account password.
- `--key`: An OpenRouter API key (any value works against a fixture worker).
