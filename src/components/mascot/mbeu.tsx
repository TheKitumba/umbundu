import React, { useEffect, useState } from "react";
import Animated, {
    cancelAnimation,
    Easing,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from "react-native-reanimated";
import Svg, { Circle, Ellipse, G, Path, Rect } from "react-native-svg";

import { useColors } from "@/theme/scheme";

export type Mood = "calmo" | "feliz" | "pensa" | "triste" | "dorme";
export type Outfit = "chapeu" | "lenco" | "oculos" | "coroa";

type MbeuProps = { size?: number; mood?: Mood; outfit?: Outfit | null; still?: boolean };

function Eyes({ mood, blink, color }: { mood: Mood; blink: boolean; color: string }) {
    const line = { stroke: color, strokeWidth: 4.5, strokeLinecap: "round" as const, fill: "none" };
    if (mood === "dorme" || blink) {
        return (
            <>
                <Path d="M41 73 q6 4 12 0" {...line} />
                <Path d="M67 73 q6 4 12 0" {...line} />
            </>
        );
    }
    if (mood === "feliz") {
        return (
            <>
                <Path d="M41 75 q6 -11 12 0" {...line} />
                <Path d="M67 75 q6 -11 12 0" {...line} />
            </>
        );
    }
    if (mood === "triste") {
        return (
            <>
                <Circle cx={47} cy={74} r={4.6} fill={color} />
                <Circle cx={73} cy={74} r={4.6} fill={color} />
                <Path d="M41 67 l9 -4 M79 67 l-9 -4" {...line} strokeWidth={3.5} />
            </>
        );
    }
    const dx = mood === "pensa" ? 4 : 0;
    const dy = mood === "pensa" ? -5 : 0;
    return (
        <>
            <Rect x={42.5 + dx} y={64 + dy} width={9.5} height={17} rx={4.75} fill={color} />
            <Rect x={68 + dx} y={64 + dy} width={9.5} height={17} rx={4.75} fill={color} />
        </>
    );
}

function Wearing({ outfit, accent }: { outfit: Outfit; accent: string }) {
    if (outfit === "chapeu") {
        return (
            <G>
                <Path d="M40 51 q2 -21 20 -21 q18 0 20 21 z" fill="#F2C46B" />
                <Path d="M41 46 q19 5 38 0 l1 6 q-20 5 -40 0 z" fill={accent} />
                <Ellipse cx={60} cy={53} rx={33} ry={5.5} fill="#F2C46B" />
            </G>
        );
    }
    if (outfit === "coroa") return <Path d="M42 52 l-3 -19 l11 8 l10 -13 l10 13 l11 -8 l-3 19 z" fill="#F2C46B" />;
    if (outfit === "lenco") {
        return (
            <G>
                <Path d="M35 92 q25 12 50 0 l-2 9 q-23 9 -46 0 z" fill={accent} />
                <Path d="M60 100 l-9 13 l9 -3 l9 3 z" fill={accent} />
            </G>
        );
    }
    return (
        <G stroke={accent} strokeWidth={4} fill="none">
            <Circle cx={47} cy={72.5} r={12.5} />
            <Circle cx={73} cy={72.5} r={12.5} />
        </G>
    );
}

/** Mbeu, the tortoise: in Ovimbundu tales it's the slow one who turns out to know more. */
export function Mbeu({ size = 120, mood = "calmo", outfit, still }: MbeuProps) {
    const colors = useColors();
    const reduced = useReducedMotion();
    const [blink, setBlink] = useState(false);
    const t = useSharedValue(0);
    const moving = !still && !reduced;

    useEffect(() => {
        if (!moving) return;
        const ease = { duration: mood === "feliz" ? 420 : 1700, easing: Easing.inOut(Easing.quad) };
        t.value = withRepeat(withSequence(withTiming(1, ease), withTiming(-1, ease)), -1, true);
        return () => cancelAnimation(t);
    }, [mood, moving, t]);

    useEffect(() => {
        if (!moving) return;
        let open: ReturnType<typeof setTimeout>;
        const timer = setInterval(() => {
            setBlink(true);
            open = setTimeout(() => setBlink(false), 130);
        }, 3600);
        return () => {
            clearInterval(timer);
            clearTimeout(open);
        };
    }, [moving]);

    const style = useAnimatedStyle(() => ({
        transform: [{ rotate: `${t.value * 3.5}deg` }, { translateY: -Math.abs(t.value) * 2 }],
    }));
    const pattern = { stroke: colors.onInk, strokeOpacity: 0.45, strokeWidth: 2.5, fill: "none" };

    return (
        <Animated.View style={[{ width: size, height: size }, style]} accessible={false}>
            <Svg width={size} height={size} viewBox="0 0 120 120">
                <Ellipse cx={17} cy={68} rx={17} ry={10} transform="rotate(35 17 68)" fill={colors.ink} />
                <Ellipse cx={103} cy={68} rx={17} ry={10} transform="rotate(-35 103 68)" fill={colors.ink} />
                <Ellipse cx={28} cy={107} rx={13} ry={9} transform="rotate(-25 28 107)" fill={colors.ink} />
                <Ellipse cx={92} cy={107} rx={13} ry={9} transform="rotate(25 92 107)" fill={colors.ink} />
                <Ellipse cx={60} cy={82} rx={47} ry={32} fill={colors.ink} stroke={colors.page} strokeWidth={3} />
                <Path d="M48 79 L72 79 L81 92 L72 105 L48 105 L39 92 Z" {...pattern} />
                <Path d="M39 92 L15 89 M81 92 L105 89 M48 105 L42 112 M72 105 L78 112" {...pattern} />
                <Circle cx={60} cy={45} r={31} fill={colors.ink} stroke={colors.page} strokeWidth={3.5} />
                <G transform="translate(0 -28)">
                    <Eyes mood={mood} blink={blink && mood !== "feliz"} color={colors.page} />
                    {outfit ? <Wearing outfit={outfit} accent={colors.accent} /> : null}
                </G>
            </Svg>
        </Animated.View>
    );
}
