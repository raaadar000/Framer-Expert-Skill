import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"

interface Row {
    label: string
    value: number
}
interface Props {
    rows?: Row[]
    endpoint?: string
    color?: string
    loadingText?: string
    errorText?: string
    style?: React.CSSProperties
}

const sample = [{ label: "A", value: 8 }, { label: "B", value: 12 }]

function valid(rows: unknown): rows is Row[] {
    return Array.isArray(rows) && rows.length > 0 && rows.length <= 20 &&
        rows.every(row => typeof row?.label === "string" && row.label.trim() &&
            Number.isFinite(row.value) && row.value >= 0)
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 360
 */
export default function SeriesChart({
    rows = sample, endpoint = "", color = "#2459D3", style,
    loadingText = "Loading data…", errorText = "Data unavailable",
}: Props) {
    const isStatic = useIsStaticRenderer()
    const url = isStatic ? "" : endpoint.trim()
    const [remote, setRemote] = React.useState<{ url: string, rows: Row[] | null }>()

    React.useEffect(() => {
        if (!url) return
        const controller = new AbortController()
        const timeout = setTimeout(() => {
            controller.abort()
            setRemote({ url, rows: null })
        }, 8000)
        async function load() {
            try {
                const target = new URL(url)
                if (target.protocol !== "https:" || target.username || target.password) {
                    throw new Error("Expected a public HTTPS endpoint")
                }
                const response = await fetch(target.href, {
                    signal: controller.signal, credentials: "omit", referrerPolicy: "no-referrer",
                })
                if (!response.ok) throw new Error("HTTP error")
                const data: unknown = await response.json()
                if (!controller.signal.aborted) setRemote({ url, rows: valid(data) ? data : null })
            } catch {
                if (!controller.signal.aborted) setRemote({ url, rows: null })
            } finally {
                clearTimeout(timeout)
            }
        }
        void load()
        return () => {
            clearTimeout(timeout)
            controller.abort()
        }
    }, [url])

    const items = !url ? rows : remote?.url === url ? remote.rows : undefined
    const container = { width: "100%", minWidth: 0, ...style }
    if (!valid(items)) {
        return <div role="status" style={container}>{items === undefined ? loadingText : errorText}</div>
    }

    const max = Math.max(...items.map(item => item.value)) || 1
    return (
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12, ...container }}>
            {items.map(({ label, value }, i) => (
                <li key={i} style={{ minWidth: 0, overflowWrap: "anywhere" }}>
                    <div>{label} · {value}</div>
                    <div aria-hidden="true" style={{
                        marginTop: 4, height: 8, background: color,
                        width: `${100 * (value / max)}%`,
                    }} />
                </li>
            ))}
        </ul>
    )
}

addPropertyControls(SeriesChart, {
    rows: {
        type: ControlType.Array, title: "Local rows", maxCount: 20,
        control: {
            type: ControlType.Object,
            controls: {
                label: { type: ControlType.String, defaultValue: "Item" },
                value: { type: ControlType.Number, min: 0, defaultValue: 1 },
            },
        },
        defaultValue: sample,
    },
    endpoint: { type: ControlType.String, title: "Public URL", defaultValue: "" },
    color: { type: ControlType.Color, title: "Bars", defaultValue: "#2459D3" },
    loadingText: { type: ControlType.String, title: "Loading", defaultValue: "Loading data…" },
    errorText: { type: ControlType.String, title: "Error", defaultValue: "Data unavailable" },
})
