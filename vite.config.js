import { defineConfig } from 'vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
export default defineConfig(({ command, isPreview }) => ({
 plugins: [
 react(),
 babel({ presets: [reactCompilerPreset()] }),
 ],
 base:
 command === "build" || isPreview === true
 ? "/InterfaceHumanoComputador"
 : "/",
}));