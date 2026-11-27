import { PageHeaderComponent } from "./page-header.component";
import { SectionCardComponent } from "./section-card.component";
import { StateComponent } from "./state.component";
import { StatusChipComponent } from "./status-chip.component";

export { PageHeaderComponent } from "./page-header.component";
export { SectionCardComponent } from "./section-card.component";
export { StateComponent, type StateKind } from "./state.component";
export { StatusChipComponent, type Tone } from "./status-chip.component";

/** All shared building blocks, for a component's `imports`. */
export const UI = [
  PageHeaderComponent,
  SectionCardComponent,
  StateComponent,
  StatusChipComponent,
] as const;
