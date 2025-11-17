# Design Guidelines: Mongolian Inventory Management System

## Design Approach

**Selected Approach:** Design System (Utility-Focused)

This is a data-heavy inventory management application where clarity, efficiency, and usability are paramount. Drawing inspiration from modern productivity tools like Linear and Notion for their clean, functional aesthetics combined with Material Design principles for data-rich interfaces.

**Core Principles:**
- Clarity over decoration
- Immediate scanability of inventory data
- Minimal friction for common tasks (add, edit, search, complete)
- Robust support for Cyrillic/Mongolian typography

## Typography

**Font Selection:**
- Primary: Noto Sans (excellent Cyrillic support) or Inter via Google Fonts CDN
- Fallback: system-ui, -apple-system, sans-serif

**Hierarchy:**
- Page Headers: text-2xl font-semibold (Mongolian section titles)
- Product Names: text-base font-medium
- Labels/Field Names: text-sm font-medium text-gray-600
- Data/Numbers: text-sm tabular-nums (for price/quantity alignment)
- Button Text: text-sm font-medium
- Search Input: text-base

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, and 8 consistently
- Component padding: p-4, p-6
- Section margins: mb-6, mb-8
- Gap between elements: gap-4, gap-6
- Input/button height: h-10, h-12

**Container Structure:**
- Main container: max-w-6xl mx-auto px-4 py-8
- Two-column layout for forms vs. inventory list (if space permits)
- Full-width data table/list with proper spacing

## Component Library

### Primary Navigation/Header
- Clean top bar with app title "Агуулах Удирдлага" (Warehouse Management)
- Search bar prominently placed (w-full md:max-w-md)
- "Бүтээгдэхүүн Нэмэх" (Add Product) button in primary position

### Product List/Table
- Automatic index column (w-12, text-center)
- Product name column (flex-1, font-medium)
- Price input field (w-24, number input with currency symbol)
- Quantity input field (w-20, number input)
- Calculated total display (w-32, font-semibold, tabular-nums)
- "Дуусгах" button (w-24)
- Edit/actions column (w-16, icon buttons)
- Alternating row treatment for scanability
- Inline editing pattern (click-to-edit or always-editable fields)

### Forms (Add/Edit Product)
- Modal or side panel approach for adding products
- Input fields: h-10 with clear labels above
- Form layout: space-y-4
- Label styling: text-sm font-medium mb-1
- Required field indicators
- Primary action button at bottom-right

### Search Component
- Prominent search bar: h-12 rounded-lg
- Search icon (Heroicons) positioned left inside input (pl-10)
- Clear/reset button when active
- Real-time filtering (no submit button needed)

### Buttons
- Primary ("Дуусгах", "Нэмэх"): px-6 py-2.5 rounded-lg font-medium
- Secondary (Edit, Cancel): px-4 py-2 rounded-md
- Icon buttons: w-10 h-10 rounded-md (for edit/delete actions)
- Disabled states clearly indicated

### Input Fields
- Standard height: h-10
- Border treatment: border rounded-md
- Focus states: ring-2 offset-0
- Number inputs: Right-aligned text for price/quantity
- Mongolian placeholder text in all fields

### Warehouse Section Display
- Card-based or list-based inventory view
- Each product shows: Name, Initial Quantity, Current Stock
- Visual indicator when stock is low
- Editable inline with click-to-edit pattern

## Icons

**Library:** Heroicons (via CDN)
- Search: magnifying-glass
- Add: plus-circle
- Edit: pencil-square
- Delete: trash
- Check/Complete: check-circle

## Layout Patterns

### Main Dashboard Layout
```
[Header with Search + Add Button]
     ↓
[Product List/Table - ordered by addition]
- Index | Name | Price Input | Qty Input | Total | Complete Button | Actions
     ↓
[Warehouse Section Below or Separate Tab]
```

### Add Product Modal/Panel
- Centered modal (max-w-md) or right-side panel (w-96)
- Fields: Product Name (required), Initial Quantity (required, number)
- Clear "Хадгалах" (Save) and "Цуцлах" (Cancel) actions

### Responsive Behavior
- Desktop: Full table with all columns visible
- Tablet: Stack some columns, maintain core functionality
- Mobile: Card-based layout (stack vertically), one product per card

## Data Display Patterns

**Empty States:**
- When no products: Centered message with "Бүтээгдэхүүн Нэмэх" CTA
- When search returns nothing: "Илэрц олдсонгүй" message

**Calculation Display:**
- Live total calculation (price × quantity) updates on input change
- Display format: "₮" symbol + formatted number (e.g., "₮ 45,000")

**Inventory Status:**
- Show remaining stock after each "Дуусгах" action
- Visual feedback when quantity changes (subtle highlight/flash)

## Accessibility

- All inputs have proper labels in Mongolian
- Number inputs have appropriate inputmode="numeric"
- Focus indicators on all interactive elements
- Keyboard navigation for entire workflow
- Clear error messages in Mongolian

## Animations

**Minimal, Purposeful Only:**
- Subtle fade-in for modal/panel appearance
- Smooth number counting for total calculation (optional enhancement)
- Brief highlight when stock quantity updates
- No decorative animations

## Images

**No Images Required:** This is a functional inventory management tool. No hero images, product images, or decorative imagery needed. Focus is entirely on data clarity and operational efficiency.