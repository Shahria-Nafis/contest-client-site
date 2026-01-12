# ContestHub Design System & Styling Guide

## Color Palette

### Primary Colors
```
Primary (Indigo):     #6366f1
Secondary (Teal):     #14b8a6
Accent (Orange):      #f97316
```

### Neutral Colors
```
Base-100 (Light):     #ffffff
Base-200 (Light):     #f9fafb
Base-300 (Light):     #f3f4f6

Base-100 (Dark):      #0f172a
Base-200 (Dark):      #1e293b
Base-300 (Dark):      #334155

Text Color:           #1f2937 (light), #f3f4f6 (dark)
```

## Typography

### Font Family
- Primary: Tailwind default (system fonts)
- Font stack: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif

### Font Sizes & Weights
```
Text Size (px) | Rem   | Font Weight   | Usage
6xl            | 3.75  | bold (700)    | Page titles
5xl            | 3     | bold (700)    | Section titles
4xl            | 2.25  | bold (700)    | Card titles
3xl            | 1.875 | bold (700)    | Subsection titles
2xl            | 1.5   | semibold (600)| Featured text
xl             | 1.25  | semibold (600)| Headers
lg             | 1.125 | medium (500)  | Body text
base           | 1     | normal (400)  | Standard body
sm             | 0.875 | normal (400)  | Secondary text
xs             | 0.75  | normal (400)  | Meta/small text
```

## Spacing System

### Consistent Margins & Padding
```
px/py: 4    = 1rem    (spacing-4)
px/py: 6    = 1.5rem  (spacing-6)
px/py: 8    = 2rem    (spacing-8)
px/py: 12   = 3rem    (spacing-12)
px/py: 16   = 4rem    (spacing-16)
px/py: 20   = 5rem    (spacing-20)
```

### Section Spacing
- Page top padding: `py-12` to `py-20`
- Section margins: `mb-12` to `mb-16`
- Item gaps: `gap-6` to `gap-8`
- Inner padding: `p-4` to `p-8`

## Border Radius

```
Buttons:      rounded-lg   (0.5rem)
Cards:        rounded-2xl  (1rem)
Inputs:       rounded-xl   (0.75rem)
Large items:  rounded-3xl  (1.5rem)
Full circle:  rounded-full (50%)
```

## Shadows

```
Shadow Levels:
Shadow-sm:  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
Shadow-md:  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
Shadow-lg:  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
Shadow-xl:  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);

Usage:
- Cards: shadow-lg
- Hover state: hover:shadow-xl
- Modals: shadow-2xl
```

## Buttons

### Button Styles
```jsx
// Primary Button
<button className="btn btn-primary text-white">Primary</button>

// Secondary Button
<button className="btn btn-secondary text-white">Secondary</button>

// Outline Button
<button className="btn btn-outline btn-primary">Outline</button>

// Ghost Button
<button className="btn btn-ghost">Ghost</button>

// Disabled State
<button className="btn" disabled>Disabled</button>
```

### Button Sizes
```
btn-xs      - Extra small (24px)
btn-sm      - Small (32px)
btn-md      - Medium (40px) [default]
btn-lg      - Large (48px)
```

## Cards

### Standard Card Structure
```jsx
<div className="rounded-2xl border border-base-300 bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300">
  <div className="p-6">
    <h3 className="text-xl font-bold mb-3">Title</h3>
    <p className="text-base-content/70">Content</p>
  </div>
</div>
```

### Card Spacing
- Padding: `p-6` (1.5rem)
- Border: `border-base-300`
- Background: `bg-base-100`
- Gap between items: `gap-6`

## Inputs & Forms

### Input Field Style
```jsx
<input
  type="text"
  className="px-4 py-3 rounded-lg border border-base-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
  placeholder="Enter text..."
/>
```

### Form Label Style
```jsx
<label className="text-sm font-bold text-base-content block mb-2">
  Field Label
</label>
```

### Validation States
```
Valid:   border-success focus:ring-success
Error:   border-error focus:ring-error
Warning: border-warning focus:ring-warning
```

## Responsive Grid

### Grid Columns
```
Mobile:   grid-cols-1
Tablet:   md:grid-cols-2
Desktop:  lg:grid-cols-3 or lg:grid-cols-4
```

### Breakpoints
```
sm: 640px   (small devices)
md: 768px   (tablets)
lg: 1024px  (desktops)
xl: 1280px  (large desktops)
2xl: 1536px (extra large)
```

### Container Widths
```
max-w-5xl:  64rem (default for most pages)
max-w-7xl:  80rem (wide content)
max-w-4xl:  56rem (narrow content)
max-w-2xl:  42rem (very narrow)
```

## Animations

### Standard Transitions
```css
transition: all 200ms ease-in-out;
transition-duration: 300ms;
```

### Hover States
```
hover:shadow-xl
hover:scale-105
hover:bg-primary/10
hover:border-primary
hover:text-primary
```

### Animations Available
```
animate-pulse    - Pulsing opacity
animate-bounce   - Bouncing
animate-fadeIn   - Custom fade in
animate-slideUp  - Custom slide up
```

## Text Utilities

### Truncation
```
line-clamp-1    - Single line with ellipsis
line-clamp-2    - Two lines with ellipsis
line-clamp-3    - Three lines with ellipsis
```

### Text Colors
```
text-base-content      - Primary text color
text-base-content/70   - Secondary text (70% opacity)
text-base-content/60   - Tertiary text (60% opacity)
text-error            - Error text
text-success          - Success text
text-warning          - Warning text
text-primary          - Primary color text
```

## Responsive Visibility

```
hidden        - Hidden by default
sm:block      - Visible on small screens
md:hidden     - Hidden on tablets
lg:flex       - Flex on desktops
```

## Dark Mode

### Usage
- All components automatically support dark mode
- Use `dark:` prefix for dark-only styles
- Color classes automatically adapt

### Examples
```jsx
<div className="bg-base-100 dark:bg-base-100">
  <p className="text-base-content dark:text-base-content">
    Text that adapts to theme
  </p>
</div>
```

## Component Examples

### Feature Card
```jsx
<div className="p-8 rounded-2xl bg-base-100 border border-base-300 hover:border-primary/50 hover:shadow-xl transition-all duration-300 group">
  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6">
    <Icon className="text-white text-2xl" />
  </div>
  <h3 className="text-xl font-bold text-base-content mb-3">Title</h3>
  <p className="text-base-content/70">Description</p>
</div>
```

### Stats Card
```jsx
<div className="p-8 text-center rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
  <div className="text-4xl font-bold text-primary mb-2">123</div>
  <p className="text-base-content/70">Label</p>
</div>
```

### Alert/Notification
```jsx
<div className="p-4 bg-primary/10 border border-primary/30 rounded-xl text-base-content">
  Message content
</div>
```

## Best Practices

1. **Consistency**: Use the same spacing, colors, and typography throughout
2. **Accessibility**: Always provide proper contrast and ARIA labels
3. **Responsiveness**: Test on mobile, tablet, and desktop
4. **Performance**: Use transitions sparingly, avoid excessive animations
5. **Semantics**: Use proper HTML elements (buttons, links, etc.)
6. **Contrast**: Ensure text is readable in both light and dark modes
7. **Spacing**: Maintain consistent spacing between elements
8. **Borders**: Use border-base-300 for dividers and card borders
9. **Hover States**: Add visual feedback on interactive elements
10. **Loading States**: Show loaders and skeleton screens

## Common Pattern: Card Grid
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {items.map((item) => (
    <div key={item.id} className="rounded-2xl border border-base-300 shadow-lg hover:shadow-xl transition">
      {/* Card content */}
    </div>
  ))}
</div>
```

## Common Pattern: Section
```jsx
<section className="py-20 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-5xl font-bold text-base-content mb-12">Section Title</h2>
    {/* Section content */}
  </div>
</section>
```

---

**Version**: 1.0  
**Last Updated**: January 2026  
**Maintained By**: Design Team
