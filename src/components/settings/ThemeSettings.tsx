// components/settings/ThemeSettings.tsx
"use client";
import { useTheme } from "next-themes";
import SettingsCard from "./SettingsCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon, faDesktop } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";

export default function ThemeSettings() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    useEffect(() => setMounted(true), []);

    if (!mounted) {
        return null; // or a skeleton loader
    }

    const themes = [
        { name: "Light", value: "light", icon: faSun },
        { name: "Dark", value: "dark", icon: faMoon },
        { name: "System", value: "system", icon: faDesktop },
    ];

    return (
        <SettingsCard
            title="Theme"
            description="Select your preferred color scheme for the application."
        >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {themes.map((t) => (
                    <button
                        key={t.value}
                        onClick={() => setTheme(t.value)}
                        className={`p-4 rounded-lg border-2 text-center transition-colors ${
                            theme === t.value ? 'border-blue-500 bg-blue-500/10' : 'border-white/20 hover:bg-white/50 dark:hover:bg-white/10'
                        }`}
                    >
                        <FontAwesomeIcon icon={t.icon} className="text-2xl mb-2 mx-auto" />
                        <p className="font-semibold">{t.name}</p>
                    </button>
                ))}
            </div>
        </SettingsCard>
    );
}