# Component Template Renderer

A small Node.js template renderer with Angular-inspired syntax. It reads a template from disk and returns a string with component properties, method results, repeated blocks, and registered child components inserted.

This is an experimental, server-side renderer. It does not provide browser reactivity or DOM updates.

## Features

- Insert string properties with `{{propertyName}}`.
- Insert the result of a string-returning method with `{{methodName()}}`.
- Repeat a simple block using `*for="item of items;"`.
- Render registered components using tags that match their JavaScript class names.
- Use Node.js built-in modules without third-party dependencies.

## Getting started

Clone the repo and run `node main.js`.There are two components with two respective templates

## API

| API | Description |
| --- | --- |
| `new Component(url, classData)` | Reads the template synchronously as UTF-8. `url` is the template path; `classData` is normally the subclass prototype. |
| `inform(mod)` | Stores a registry object whose `components` property contains child component instances. |
| `print()` | Processes the loaded template and returns the rendered string. |



