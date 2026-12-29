import * as React from "react"
import { forwardRef, type ComponentType } from "react"

// For a layer that actually receives onClick. This event stays in the document.
export function withActivation(Component: ComponentType<any>): ComponentType<any> {
    return forwardRef<any, any>(function Activation(props, ref) {
        function handleClick(...args: [React.MouseEvent?, ...any[]]) {
            const result = props.onClick?.(...args)
            const event = args[0]
            const target = event?.currentTarget
            if (!event?.defaultPrevented && typeof target?.dispatchEvent === "function") {
                target.dispatchEvent(new CustomEvent("site:activation", { bubbles: true }))
            }
            return result
        }
        return <Component {...props} ref={ref} onClick={handleClick} />
    })
}
