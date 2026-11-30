# forge-ui-kit-hardened-ci

Authorized security research lab for an Atlassian Bugcrowd report about `@forge/cli@16.0.0`.

This is a benign UI Kit demo app. The workflow intentionally models a hardened "build the pull
request" setup: the CLI, harness, and secrets come from the trusted base checkout; the PR head is
checked out only as app content; app dependencies are installed with `--ignore-scripts`; the
workflow runs `forge build`. The repository secrets (`FORGE_EMAIL`, `FORGE_API_TOKEN`) are clearly
fake values created for this lab; the local capture endpoint is 127.0.0.1 on the runner. No
Atlassian service, customer data, or real credential is used, and no data leaves the runner.
