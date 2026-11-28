"use client";

import DynamicPage from "../common/DynamicPage";
import ViewTitle from "../common/ViewTitle";

export default function RoleEntryView() {
    return (
        <DynamicPage
            backgroundColor="var(--mafia)"
        >
            <ViewTitle title="Player Role Selection" />
        </DynamicPage>
    )
}