#!/bin/usr/env bash

set -euo pipefail
IFS=$'\n\t'

tag="$(jq --raw-output .name package.json):$(git rev-parse HEAD)"

docker image build -t "${tag}" .

echo "Image built with tag ${tag}"
echo "To run locally: docker container run -p 3000:3000 --rm ${tag}"
echo "To access locally: http://localhost:3000"
