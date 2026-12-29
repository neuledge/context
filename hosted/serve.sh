#!/bin/sh
# --libs with every installed library hides the search/download tools, so no
# question leaves our network and nobody can install packages from outside.
set -eu
libs=$(node dist/cli.js list | awk '$1 ~ /.@/ {print $1}')
[ -n "$libs" ] || { echo "no libraries installed" >&2; exit 1; }
# shellcheck disable=SC2086 # one argument per library
exec node dist/cli.js serve --http 8080 --host 0.0.0.0 --libs $libs
