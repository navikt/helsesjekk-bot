'use client'

import { Chart } from '@tanstack/charts/react'
import React, { ReactElement, useMemo } from 'react'

import { CountRow, createCountBarChart } from './chart-definitions'

type Props = {
    data: CountRow[]
    label: string
}

export function CountBarGraph({ data, label }: Props): ReactElement {
    const definition = useMemo(() => createCountBarChart(data, label), [data, label])

    return (
        <div className="w-full">
            <Chart definition={definition} height={240} ariaLabel={label} />
        </div>
    )
}
