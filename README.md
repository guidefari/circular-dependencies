# Circular Dependencies Demo

This Bun program demonstrates the dangers of circular dependencies in JavaScript/TypeScript modules.

📖 **Read the full analysis**: [CIRCULAR_DEPENDENCIES_RISKS.md](CIRCULAR_DEPENDENCIES_RISKS.md)

## The Problem

When you run `bun run main.ts`, you'll see:

```
ReferenceError: Cannot access 'configA' before initialization.
```

This happens because:
1. `moduleA.ts` imports from `moduleB.ts`
2. `moduleB.ts` imports from `moduleA.ts`
3. When `moduleB.ts` loads, it tries to access `configA` from `moduleA.ts`
4. But `moduleA.ts` hasn't finished loading yet, so `configA` is undefined
5. This causes a ReferenceError during module initialization

## The Dangers

Circular dependencies can cause:
- **ReferenceError**: Variables accessed before initialization
- **Undefined values**: Modules may be partially loaded
- **Runtime crashes**: Unexpected behavior during app startup
- **Maintenance nightmares**: Hard to refactor and debug
- **Bundle size issues**: Circular deps can prevent tree shaking

## How to Fix

1. **Restructure code**: Move shared logic to a third module
2. **Use dependency injection**: Pass dependencies as parameters
3. **Lazy loading**: Import modules only when needed
4. **Event-driven architecture**: Use events instead of direct imports

## Running the Demo

```bash
# See the circular dependency error
bun run main.ts

# See the working fixed version
cd fixed && bun run main.ts

# View dependency graphs (requires Graphviz)
bun run deps        # Generate circular dependency graph
bun run deps-fixed  # Generate fixed version graph
```

## Dependency Visualization

This project uses [Madge](https://github.com/pahen/madge) to visualize dependencies:

- `deps.png` - Shows the circular dependency cycle
- `fixed/deps-fixed.png` - Shows the clean dependency structure

The circular dependency creates this problematic structure:
```
main.ts → moduleA.ts → moduleB.ts → moduleA.ts (cycle!)
```

While the fixed version has a clean hierarchy with no cycles:
```
config.ts
main.ts → moduleA.ts → config.ts
main.ts → moduleB.ts → config.ts
```

## Fixed Version

The `fixed/` directory shows how to resolve circular dependencies by:
1. Moving shared configuration to a separate `config.ts` module
2. Eliminating function calls between modules that created the cycle
3. Having both modules import only from the shared config, not from each other
4. This creates a clean dependency hierarchy with no cycles