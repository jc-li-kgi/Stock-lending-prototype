# 陰影 Shadow（2026.10 更新）

陰影用來塑造空間層級關係或提示互動性，從而使用戶更好地理解界面結構與內容。

來源：Figma MDS_Foundation — https://www.figma.com/design/FJXqf9mYYqclahNPGXYzR3/MDS_Foundation?node-id=65-8915

## 陰影高度原則 Elevation Principle

陰影大小反映高度，更高的表面有較大的陰影，而低的表面有較小的陰影。

## 陰影值 Shadow Values

| Token | X position | Y position | Spread | Blur | Opacity | Color | CSS 變數 |
|---|---|---|---|---|---|---|---|
| Shadow 1：Light | 0 px | 1 px | 0 px | 8 px | 2 % | #0044AD | `--shadow-light` |
| Shadow 2：Basic | 0 px | 2 px | 0 px | 12 px | 4 % | #0044AD | `--shadow-basic` |
| Shadow 3：Popover | 0 px | 4 px | 0 px | 16 px | 8 % | #0044AD | `--shadow-popover` |

## 各陰影適用情境 Usage Guide

常用陰影使用規則建議如下：

| Type | App | Internet Banking | Web Desktop | Web Mobile |
|---|---|---|---|---|
| **Light** | Unselected currency selector、Unselected bank card | Unselected currency selector、Unselected bank card | -- | -- |
| **Basic** | Card、List、Sheet、Banner、Selected currency selector | Card、List、Sheet、Banner、Selected currency selector | Card、Navi Bar | Card、Navi Bar |
| **Popover** | Dialog、Dropdown、Top & bottom navigation、Half screen modal、Floating bottom | Dialog、Dropdown、Top & bottom navigation、Half screen modal、Floating bottom | Floating Button、Dropdown、Chatbot、Dialog | Floating Button、Dropdown、Chatbot、Dialog |

## 適用／不適用情況 Dos and Don'ts

陰影值為固定參數，不可任意調動變量。

Don't（以下皆為錯誤示範）：

- 調整不透明度（例：Opacity 100 %）
- 調整模糊範圍（例：Blur 70 px）
- 調整水平位移（例：X position 20 px）
- 調整垂直位移（例：Y position 20 px）

## 開發對應

前端直接引用 `shadow.css` 中定義的 token，不需硬編數值：

```css
.card   { box-shadow: var(--shadow-basic); }
.dialog { box-shadow: var(--shadow-popover); }
```

最後同步：2026-12-24
