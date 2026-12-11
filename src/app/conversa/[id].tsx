import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";

import { Conversation } from "@/components/lesson/conversation";
import { findTalk } from "@/data/talks";
import NotFoundScreen from "@/app/+not-found";

export default function TalkScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [round, setRound] = useState(0);
    const talk = findTalk(id);
    if (!talk) return <NotFoundScreen />;
    return <Conversation key={round} talk={talk} onAgain={() => setRound(round + 1)} />;
}
