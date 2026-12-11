import { usePathname, useRouter } from "expo-router";
import React, { useState } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icon/icon";
import {
    BookOpen01Icon,
    Home07Icon,
    Message02Icon,
    PencilEdit02Icon,
    Plant01Icon,
    PlusSignIcon,
    RepeatIcon,
    Route01Icon,
    UserIcon,
} from "@/components/icon/icons";
import { Row } from "@/components/ui/card";
import { Sheet } from "@/components/ui/sheet";
import { Tap } from "@/components/ui/tap";
import { useNext } from "@/hooks/use-next";
import { SHADOW_FLOAT, useColors } from "@/theme/scheme";

const LEFT = [
    { href: "/", label: "Início", icon: Home07Icon },
    { href: "/dicionario", label: "Dicionário", icon: BookOpen01Icon },
] as const;
const RIGHT = [
    { href: "/aprender", label: "Aprender", icon: Route01Icon },
    { href: "/eu", label: "Eu", icon: UserIcon },
] as const;

/** Floating pill; the black button opens everything there is to practise. */
export function TabBar() {
    const path = usePathname();
    const router = useRouter();
    const colors = useColors();
    const { bottom } = useSafeAreaInsets();
    const [open, setOpen] = useState(false);
    const { lesson, due } = useNext();

    const go = (href: Parameters<typeof router.push>[0]) => {
        setOpen(false);
        router.push(href);
    };

    const tab = ({ href, label, icon }: (typeof LEFT)[number] | (typeof RIGHT)[number]) => {
        const active = path === href;
        return (
            <Tap
                key={href}
                accessibilityRole="tab"
                accessibilityLabel={label}
                accessibilityState={{ selected: active }}
                onPress={() => router.navigate(href)}
                className={`h-[52px] w-[60px] items-center justify-center rounded-full ${active ? "bg-card" : ""}`}
            >
                <Icon icon={icon} size={24} color={active ? colors.ink : colors.mute} />
            </Tap>
        );
    };

    return (
        <View
            pointerEvents="box-none"
            className="absolute bottom-0 left-0 right-0 items-center"
            style={{ paddingBottom: Math.max(bottom, 14) }}
        >
            <View className="flex-row items-center gap-1 rounded-full bg-raised p-2" style={SHADOW_FLOAT}>
                {LEFT.map(tab)}
                <Tap
                    accessibilityLabel="Praticar"
                    onPress={() => setOpen(true)}
                    className="mx-1 h-[58px] w-[58px] items-center justify-center rounded-full bg-ink"
                >
                    <Icon icon={PlusSignIcon} size={26} color={colors.onInk} strokeWidth={2.4} />
                </Tap>
                {RIGHT.map(tab)}
            </View>
            <Sheet open={open} title="O que vamos praticar?" onClose={() => setOpen(false)}>
                <View className="gap-4 rounded-card bg-card p-4">
                    {lesson ? (
                        <Row
                            icon={Plant01Icon}
                            accent
                            title={`${lesson.unit.title} · ${lesson.title}`}
                            sub="A próxima lição"
                            onPress={() => go(`/licao/${lesson.id}`)}
                        />
                    ) : null}
                    {due > 0 ? (
                        <Row
                            icon={RepeatIcon}
                            title="Rever palavras"
                            sub={due === 1 ? "1 palavra a pedir visita" : `${due} palavras a pedir visita`}
                            onPress={() => go("/licao/revisao")}
                        />
                    ) : null}
                    <Row icon={PencilEdit02Icon} title="Ditado" sub="Ouve e escreve" onPress={() => go("/ditado")} />
                    <Row icon={Message02Icon} title="Conversa" sub="Fala com o Mbeu" onPress={() => go("/conversa")} />
                    <Row
                        icon={BookOpen01Icon}
                        title="Juntar uma palavra"
                        sub="Ensina-a ao dicionário"
                        onPress={() => go("/contribuir")}
                    />
                </View>
            </Sheet>
        </View>
    );
}
