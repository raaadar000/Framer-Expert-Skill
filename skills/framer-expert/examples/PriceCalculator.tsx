import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

interface Props {
    initialQuantity?: number
    initialRate?: number
    threshold?: number
    discount?: number
    style?: React.CSSProperties
}

function rubles(cents: number) {
    const whole = String(Math.floor(cents / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f")
    return whole + "," + String(cents % 100).padStart(2, "0") + " ₽"
}

function rateInCents(raw: string) {
    const parts = /^(\d{1,7})(?:[.,](\d{0,2}))?$/.exec(raw.trim())
    if (!parts) return null
    const cents = Number(parts[1]) * 100 + Number((parts[2] || "").padEnd(2, "0"))
    return cents <= 100_000_000 ? cents : null
}

const field: React.CSSProperties = {
    width: "100%", minWidth: 0, boxSizing: "border-box", padding: "10px 12px",
    borderRadius: 8, minHeight: 44, border: "1px solid #788495", background: "#fff",
    font: "inherit", color: "#152239", display: "block", marginTop: 4,
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 280
 */
export default function PriceCalculator({
    initialQuantity = 1, initialRate = 500, threshold = 10, discount = 10, style,
}: Props) {
    const id = React.useId()
    const [units, setUnits] = React.useState(String(initialQuantity))
    const [rate, setRate] = React.useState(String(initialRate).replace(".", ","))
    React.useEffect(() => setUnits(String(initialQuantity)), [initialQuantity])
    React.useEffect(() => setRate(String(initialRate).replace(".", ",")), [initialRate])

    const quantity = /^\d{1,5}$/.test(units.trim()) ? Number(units) : 0
    const validQuantity = quantity > 0 && quantity <= 10_000
    const cents = rateInCents(rate)
    const validTerms = Number.isInteger(threshold) && threshold >= 1 && threshold <= 10_000 &&
        Number.isInteger(discount) && discount >= 0 && discount <= 100
    const percent = quantity >= threshold ? discount : 0
    // Рассчитываем в копейках, округляем только итог.
    const total = validQuantity && cents !== null && validTerms
        ? Math.round(quantity * cents * (100 - percent) / 100)
        : null

    return (
        <div style={{
            width: "100%", minWidth: 0, boxSizing: "border-box", display: "grid",
            gridTemplateColumns: "minmax(0, 1fr)", gap: 14, padding: 14,
            background: "#fff", color: "#152239", borderRadius: 12,
            font: "16px/1.4 system-ui, sans-serif", overflowWrap: "anywhere", ...style,
        }}>
            <label>
                Количество
                <input inputMode="numeric" value={units} style={field}
                    onChange={event => setUnits(event.currentTarget.value)}
                    aria-invalid={!validQuantity}
                    aria-describedby={validQuantity ? undefined : id + "-qty"} />
            </label>
            {!validQuantity && <small id={id + "-qty"}>Введите целое число от 1 до 10 000.</small>}
            <label>
                Ставка за единицу, ₽
                <input inputMode="decimal" value={rate} style={field}
                    onChange={event => setRate(event.currentTarget.value)}
                    aria-invalid={cents === null}
                    aria-describedby={cents === null ? id + "-rate" : undefined} />
            </label>
            {cents === null && <small id={id + "-rate"}>
                Введите от 0 до 1 000 000 ₽, до двух знаков после запятой.
            </small>}
            {!validTerms ? <small>Проверьте порог и процент скидки в настройках.</small>
                : discount > 0 && <small>Скидка {discount}% от {threshold} шт. на весь заказ</small>}
            <output aria-live="polite" aria-atomic="true" style={{
                display: "grid", gap: 4, paddingTop: 12, borderTop: "1px solid #DDE3EB",
                fontVariantNumeric: "tabular-nums",
            }}>
                {total !== null && percent > 0 && <small>Применена скидка {percent}%</small>}
                <strong style={{ fontSize: 21 }}>Итого {total === null ? "—" : rubles(total)}</strong>
            </output>
        </div>
    )
}

addPropertyControls(PriceCalculator, {
    initialQuantity: {
        type: ControlType.Number, title: "Количество", defaultValue: 1,
        min: 1, max: 10_000, step: 1, displayStepper: true,
    },
    initialRate: {
        type: ControlType.Number, title: "Ставка, ₽", defaultValue: 500,
        min: 0, max: 1_000_000, step: 0.01, displayStepper: true,
    },
    threshold: {
        type: ControlType.Number, title: "Порог, шт.", defaultValue: 10,
        min: 1, max: 10_000, step: 1, displayStepper: true,
    },
    discount: {
        type: ControlType.Number, title: "Скидка, %", defaultValue: 10,
        min: 0, max: 100, step: 1,
    },
})
