import React, { useState } from "react";
import { View } from "react-native";

import { Mbeu } from "@/components/mascot/mbeu";
import { Button } from "@/components/ui/button";
import { Bar, Chip } from "@/components/ui/card";
import { Confetti } from "@/components/ui/confetti";
import { Header, Screen } from "@/components/ui/screen";
import { Sheet } from "@/components/ui/sheet";
import { Speaker } from "@/components/ui/speaker";
import { Tap } from "@/components/ui/tap";
import { Txt } from "@/components/ui/txt";
import { findTreasure, type Treasure, TREASURES } from "@/data/culture";
import { haptics } from "@/lib/haptics";
import { useProgressStore } from "@/stores/progress-store";

function Detail({ treasure, close }: { treasure: Treasure; close: () => void }) {
    const { seeds, spent, owned, outfit, buy, wear } = useProgressStore();
    const purse = seeds - spent;
    const has = owned.includes(treasure.id);
    const missing = treasure.cost - purse;
    const wearing = outfit === treasure.id;

    return (
        <View>
            <View className="items-center py-2">
                {treasure.outfit ? (
                    <Mbeu size={150} mood={has ? "feliz" : "calmo"} outfit={treasure.outfit} />
                ) : (
                    <Txt style={{ fontSize: 76, lineHeight: 96 }}>{treasure.emoji}</Txt>
                )}
            </View>
            {treasure.kind === "historia" && has ? (
                <View className="mb-6 gap-3">
                    {treasure.u ? (
                        <View className="flex-row items-center gap-3 rounded-card bg-card p-5">
                            <View className="flex-1">
                                <Txt className="font-bold text-lg">{treasure.u}</Txt>
                                <Txt className="text-sub">{treasure.pt}</Txt>
                            </View>
                            <Speaker u={treasure.u} kind="raised" />
                        </View>
                    ) : null}
                    <Txt className="text-lg text-sub">{treasure.body}</Txt>
                    {treasure.source ? <Txt className="text-xs text-mute">Fonte: {treasure.source}</Txt> : null}
                </View>
            ) : null}
            {!has ? (
                <View className="mb-5">
                    <Txt className="text-center text-sub">
                        {treasure.kind === "traje" ? "Uma coisa nova para o Mbeu vestir." : "Uma história para abrir."}
                    </Txt>
                    {missing > 0 ? (
                        <>
                            <Bar value={purse / treasure.cost} dark className="mt-4 h-[10px]" />
                            <Txt className="mt-2 text-center text-sm text-mute">Faltam {missing} sementes</Txt>
                        </>
                    ) : null}
                </View>
            ) : null}
            {!has ? (
                <Button
                    kind="accent"
                    label={`Abrir por ${treasure.cost} sementes`}
                    disabled={missing > 0}
                    onPress={() => {
                        if (buy(treasure.id)) haptics.success();
                    }}
                />
            ) : treasure.kind === "traje" ? (
                <Button
                    label={wearing ? "Tirar" : "Vestir"}
                    kind={wearing ? "soft" : "ink"}
                    onPress={() => wear(wearing ? null : treasure.id)}
                />
            ) : (
                <Button label="Fechar" kind="soft" onPress={close} />
            )}
        </View>
    );
}

export default function TreasuresScreen() {
    const seeds = useProgressStore((state) => state.seeds);
    const spent = useProgressStore((state) => state.spent);
    const owned = useProgressStore((state) => state.owned);
    const outfit = useProgressStore((state) => state.outfit);
    const [openId, setOpenId] = useState<string | null>(null);
    // What was already owned when the sheet opened, to celebrate only what's new.
    const [before, setBefore] = useState<string[]>([]);
    const open = openId ? findTreasure(openId) : undefined;
    const fresh = openId && owned.includes(openId) && !before.includes(openId);

    const grid = (kind: Treasure["kind"]) => (
        <View className="flex-row flex-wrap justify-between gap-y-3">
            {TREASURES.filter((treasure) => treasure.kind === kind).map((treasure) => {
                const has = owned.includes(treasure.id);
                return (
                    <Tap
                        key={treasure.id}
                        outer="w-[48.5%]"
                        onPress={() => {
                            setBefore(owned);
                            setOpenId(treasure.id);
                        }}
                        className={`min-h-[170px] items-center justify-center gap-2 rounded-card p-4 ${has ? "bg-accent-soft" : "bg-card"}`}
                    >
                        <Txt className={`text-4xl ${has ? "" : "opacity-40"}`}>{treasure.emoji}</Txt>
                        <Txt className="text-center font-semibold text-sm">{treasure.title}</Txt>
                        <Txt className={`text-xs ${has ? "text-accent-text" : "text-mute"}`}>
                            {outfit === treasure.id ? "a usar" : has ? "aberto" : `${treasure.cost} sementes`}
                        </Txt>
                    </Tap>
                );
            })}
        </View>
    );

    return (
        <Screen>
            <Header title="Tesouros" right={<Chip tone="accent" label={`${seeds - spent} 🌱`} />} />
            <Txt className="mb-6 text-sub">
                Troca as tuas sementes por histórias dos mais velhos e roupa para o Mbeu.
            </Txt>
            <Txt className="mb-3 font-bold text-xl">Do ondjango</Txt>
            {grid("historia")}
            <Txt className="mb-3 mt-8 font-bold text-xl">Para o Mbeu</Txt>
            {grid("traje")}
            <Sheet open={!!open} title={open?.title ?? ""} onClose={() => setOpenId(null)}>
                {open ? <Detail treasure={open} close={() => setOpenId(null)} /> : null}
                {fresh ? <Confetti /> : null}
            </Sheet>
        </Screen>
    );
}
