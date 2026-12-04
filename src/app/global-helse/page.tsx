import { Heading, Skeleton } from '@navikt/ds-react'
import { Metadata } from 'next'
import { unstable_noStore as noStore } from 'next/cache'
import React, { ReactElement, Suspense } from 'react'

import { BackLink } from '../../components/core/BackLink'
import { GlobalAskedCountGraph } from '../../components/graphs/GlobalAskedCountGraph'
import { GlobalScoreGraph } from '../../components/graphs/GlobalScoreGraph'
import { TeamScheduleStats } from '../../components/graphs/TeamScheduleStats'
import { getGlobalAskedCountTimeline, getGlobalScoreTimeline } from '../../db/score'
import { getActiveTeams } from '../../db/team'

export const metadata: Metadata = {
    title: 'Helsesjekk | Helse i Nav',
    description: 'Graf over helsen i hele Nav',
}

function Page(): ReactElement {
    return (
        <div>
            <BackLink href="/" />
            <Heading size="large">Helse hele Nav</Heading>
            <Suspense
                fallback={
                    <div className="w-full aspect-video">
                        <Heading size="medium" level="3">
                            Samlet score for alle aktive team
                        </Heading>
                        <Skeleton height="100%" width="100%" variant="rounded" />
                    </div>
                }
            >
                <GlobalGraph />
            </Suspense>
            <Suspense
                fallback={
                    <div className="w-full aspect-video mt-8">
                        <Heading size="medium" level="3">
                            Antall helsesjekker per uke
                        </Heading>
                        <Skeleton height="100%" width="100%" variant="rounded" />
                    </div>
                }
            >
                <AskedCountGraph />
            </Suspense>
            <Suspense fallback={<Skeleton className="mt-8" height={400} width="100%" variant="rounded" />}>
                <ScheduleStats />
            </Suspense>
        </div>
    )
}

async function GlobalGraph(): Promise<ReactElement> {
    noStore()

    const globalScore = await getGlobalScoreTimeline()

    return (
        <div>
            <Heading size="medium" level="3">
                Score for hele Nav de siste 52 ukene
            </Heading>
            <div className="mt-4">
                <GlobalScoreGraph data={globalScore} />
            </div>
        </div>
    )
}

async function AskedCountGraph(): Promise<ReactElement> {
    noStore()

    const askedCount = await getGlobalAskedCountTimeline()

    return (
        <div className="mt-8">
            <Heading size="medium" level="3">
                Antall helsesjekker per uke
            </Heading>
            <div className="mt-4">
                <GlobalAskedCountGraph data={askedCount} />
            </div>
        </div>
    )
}

async function ScheduleStats(): Promise<ReactElement> {
    noStore()

    const teams = await getActiveTeams()

    return <TeamScheduleStats teams={teams} />
}

export default Page
