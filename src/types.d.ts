import "react";

declare module "react" {
  interface CSSProperties {
    /** CSS variables, such as `--delay`, may be set in a style. */
    [variable: `--${string}`]: string | number | undefined;
  }
}
