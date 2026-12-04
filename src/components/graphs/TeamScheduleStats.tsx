import { Heading } from '@navikt/ds-react'
import React, { ReactElement } from 'react'

import { Team } from '../../db/types'
import { dayIndexToDay } from '../../utils/date'

import { CountRow } from './chart-definitions'
import { CountBarGraph } from './CountBarGraph'

function countBy(values: number[]): Map<number, number> {
    const map = new Map<number, number>()
    values.forEach((v) => map.set(v, (map.get(v) ?? 0) + 1))
    return map
}

function frequencyRows(teams: Team[]): CountRow[] {
    return [...countBy(teams.map((it) => it.frequency)).entries()]
        .sort(([a], [b]) => a - b)
        .map(([frequency, count]) => ({
            label: frequency === 1 ? 'Hver uke' : `Hver ${frequency}. uke`,
            count,
        }))
}

function dayRows(days: number[]): CountRow[] {
    const counts = countBy(days)
    return Array.from({ length: 7 }, (_, day) => ({ label: dayIndexToDay(day), count: counts.get(day) ?? 0 }))
}

function hourRows(hours: number[]): CountRow[] {
    const counts = countBy(hours)
    const min = Math.min(8, ...hours)
    const max = Math.max(16, ...hours)
    return Array.from({ length: max - min + 1 }, (_, i) => ({
        label: `${min + i}:00`,
        count: counts.get(min + i) ?? 0,
    }))
}

function Section({ title, data }: { title: string; data: CountRow[] }): ReactElement {
    return (
        <div>
            <Heading size="small" level="4" spacing>
                {title}
            </Heading>
            <CountBarGraph data={data} label={title} />
        </div>
    )
}

export function TeamScheduleStats({ teams }: { teams: Team[] }): ReactElement {
    return (
        <div className="mt-8">
            <Heading size="medium" level="3" spacing>
                Hvordan teamene har satt opp helsesjekken ({teams.length} aktive team)
            </Heading>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Section title="Frekvens" data={frequencyRows(teams)} />
                <div />
                <Section title="Spørredag" data={dayRows(teams.map((it) => it.postDay))} />
                <Section title="Avsløringsdag" data={dayRows(teams.map((it) => it.revealDay))} />
                <Section title="Spørretidspunkt" data={hourRows(teams.map((it) => it.postHour))} />
                <Section title="Avsløringstidspunkt" data={hourRows(teams.map((it) => it.revealHour))} />
            </div>
        </div>
    )
}
