#!/bin/sh
# Rebuild only after changing src/raster.cpp. Needs clang++ and wasm-ld in PATH.
set -eu
cd "$(dirname "$0")/.."
clang++ --target=wasm32 -std=c++17 -ffast-math -fno-math-errno -O3 -flto -mbulk-memory -msimd128 -fno-rtti -fno-exceptions -ffreestanding -nostdlib -Wl,--no-entry -Wl,--strip-all -Wl,--export-dynamic -Wl,--export-memory -Wl,-z,stack-size=131072 -Wl,--initial-memory=134217728 -Wl,--max-memory=134217728 src/raster.cpp -o dist/assets/valley.wasm
