import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"

interface Picture {
    src: string
    srcSet?: string
    alt?: string
}

interface Props {
    before?: Picture
    after?: Picture
    start?: number
    label?: string
    onAdjust?: () => void
    style?: React.CSSProperties
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 560
 */
export default function CompareImages({
    before, after, start = 50, label = "Before image visible",
    onAdjust, style,
}: Props) {
    const isStatic = useIsStaticRenderer()
    const [adjusted, setAdjusted] = React.useState<number>()
    const value = isStatic ? start : adjusted ?? start
    const pair = Boolean(before?.src && after?.src)
    const imageStyle: React.CSSProperties = {
        position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",
    }

    return (
        <div style={{ width: "100%", minWidth: 0, ...style }}>
            <div style={{ position: "relative", aspectRatio: "4 / 3", background: "#dedede" }}>
                {after?.src && <img src={after.src} srcSet={after.srcSet} alt={after.alt ?? ""} style={imageStyle} />}
                {before?.src && (
                    <img src={before.src} srcSet={before.srcSet} alt={before.alt ?? ""} style={{
                        ...imageStyle,
                        clipPath: pair ? `inset(0 ${100 - value}% 0 0)` : undefined,
                    }} />
                )}
                {!before?.src && !after?.src && isStatic && (
                    <span style={{ padding: 12, display: "block", color: "#222" }}>
                        Choose two images
                    </span>
                )}
            </div>
            {pair && (
                <label style={{ display: "grid", gap: 4, paddingTop: 8, overflowWrap: "anywhere" }}>
                    <span>{label}<span aria-hidden="true"> · {value}%</span></span>
                    <input type="range" dir="ltr" min={0} max={100} value={value}
                        aria-valuetext={`${value}%`} disabled={isStatic}
                        style={{ width: "100%", minWidth: 0, height: 44, margin: 0 }}
                        onChange={event => {
                            setAdjusted(event.currentTarget.valueAsNumber)
                            onAdjust?.()
                        }} />
                </label>
            )}
        </div>
    )
}

addPropertyControls(CompareImages, {
    before: { type: ControlType.ResponsiveImage, title: "Before" },
    after: { type: ControlType.ResponsiveImage, title: "After" },
    start: { type: ControlType.Number, title: "Start", min: 0, max: 100, step: 1, defaultValue: 50, unit: "%" },
    label: { type: ControlType.String, title: "Label", defaultValue: "Before image visible" },
    onAdjust: { type: ControlType.EventHandler, title: "Adjust" },
})
