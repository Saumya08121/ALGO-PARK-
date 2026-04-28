@echo off
echo Building WASM...

call emcc cpp/main.cpp ^
  -I cpp ^
  -I cpp/core ^
  -o wasm/engine.js ^
  -s WASM=1 ^
  -s ALLOW_MEMORY_GROWTH=1 ^
  -s EXPORTED_RUNTIME_METHODS=["cwrap","ccall"] ^
  --bind ^
  -O2

echo Done!